/* BoardprepX — app logic */
(function(){
"use strict";
const D = window.BP_DATA, C = window.BP_CONFIG;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const SUBI = { acc: "book", bst: "brief", eco: "trend" };
const I3 = { book:1, brief:1, trend:1, target:1, file:1, cal:1, play:1, cap:1, compass:1, home:1, flame:1, trophy:1, calc:1, pen:1, scale:1, factory:1, coins:1, pie:1, layers:1, clock:1, down:1, bulb:1, search:1, rocket:1 };
const I3MAP = { receipt: "calc", bars: "rocket" };
const i3 = (n, cls) => `<img class="${cls||"i3"}" src="/img/${I3MAP[n]||n}.webp" alt="" loading="lazy" decoding="async">`;
const tl = (n, c, sz) => (I3[I3MAP[n]||n] ? `<span class="tl3 ${sz||""}">${i3(n)}</span>` : `<span class="tl ${c||""} ${sz||""}">${ic(n)}</span>`);
const emo = (n, cls) => `<img class="emo ${cls||""}" src="/img/emo/${n}.webp" alt="" decoding="async">`;
const art = (n, t) => `<div class="pgh"><img class="pgart" src="/img/emo/${n}.webp" alt="" decoding="async">${t}</div>`;
const pick = a => a[Math.floor(Math.random()*a.length)];
const FUN = {
  ok: ["Sahi jawab!", "Arre waah!", "Bilkul sahi!", "Too good!", "Nailed it!", "Ekdum correct!"],
  run: ["3 in a row. On fire!", "Streak chal rahi hai!", "Koi rok nahi sakta!", "Full form mein ho aaj!"],
  no: ["Koi na, ab yaad rahega.", "Close one!", "Not quite, but now you know.", "Galti se hi seekhte hain.", "Arre, chhota sa slip."]
};
function confetti(n){
  if (window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const box = document.createElement("div"); box.className = "cft"; const cols = ["#F2B10C","#1F2A5C","#8B5CF6","#14B8A6","#F2613F"];
  for (let i = 0; i < (n||36); i++){ const p = document.createElement("i"); p.style.cssText = `left:${50+(Math.random()*60-30)}%;background:${cols[i%cols.length]};--x:${(Math.random()*2-1)*46}vw;--r:${Math.random()*720-360}deg;animation-delay:${Math.random()*.15}s;animation-duration:${1.1+Math.random()*.9}s;${i%3?"":"border-radius:50%"}`; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2400);
}
const CARI = ["receipt","scale","factory","cap","bars","pen","coins","pie"];
const CARC = ["acc","nv","eco","bst","acc","nv","eco","bst"];
const SQPI = { Accountancy:["book","acc"], "Business Studies":["brief","bst"], Economics:["trend","eco"], "Applied Mathematics":["calc","nv"], Mathematics:["calc","nv"], "English Core":["pen","nv"] };
const sb = (window.supabase && C) ? window.supabase.createClient(C.url, C.anonKey) : null;

/* ---------- theme ---------- */
function setMode(m){ document.documentElement.dataset.m = m; try{localStorage.setItem("bp_mode", m)}catch(e){} }
document.addEventListener("click", e => {
  if (e.target.closest("[data-mode]")) setMode(document.documentElement.dataset.m === "dark" ? "light" : "dark");
});

/* ---------- dates ---------- */
const BOARD = new Date(D.boardStart + "T10:30:00+05:30");
const daysTo = d => Math.max(0, Math.ceil((d - new Date()) / 864e5));
const lpDays = $("#lpDays"); if (lpDays) lpDays.textContent = daysTo(BOARD);

/* ---------- state (local + cloud) ---------- */
let user = null, profile = null;
let S = { klass: "12", quiz: {}, plan: null, streak: { last: null, n: 0 }, done: {} };
const LKEY = () => "bp_state_" + (user ? user.id : "anon");
function loadLocal(){ try{ const v = JSON.parse(localStorage.getItem(LKEY())||"null"); if (v) S = Object.assign(S, v); }catch(e){} }
let saveT = null;
function save(){
  try{ localStorage.setItem(LKEY(), JSON.stringify(S)); }catch(e){}
  if (!sb || !user) return;
  clearTimeout(saveT);
  saveT = setTimeout(() => { sb.from("progress").upsert({ user_id: user.id, state: S, updated_at: new Date().toISOString() }).then(()=>{}); }, 800);
}
async function loadCloud(){
  if (!sb || !user) return;
  const { data } = await sb.from("progress").select("state").eq("user_id", user.id).maybeSingle();
  if (data && data.state) S = Object.assign(S, data.state);
}
function bumpStreak(){
  const t = new Date().toISOString().slice(0,10);
  if (S.streak.last === t) return;
  const y = new Date(Date.now()-864e5).toISOString().slice(0,10);
  S.streak.n = S.streak.last === y ? S.streak.n + 1 : 1; S.streak.last = t;
}

/* ---------- sounds + focus music (made with ElevenLabs) ---------- */
const LS = (k, v) => { try{ if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(e){ return null; } };
let sfxOn = LS("bp_sfx") !== "0";
const SFX = {};
function sfx(n){ if (!sfxOn) return; try{ const a = SFX[n] || (SFX[n] = new Audio("/audio/" + n + ".mp3")); a.volume = 0.5; a.currentTime = 0; a.play().catch(()=>{}); }catch(e){} }
let music = null;
function musicOn(){ return !!(music && !music.paused); }
function toggleMusic(){
  if (!music){ music = new Audio("/audio/focus.mp3"); music.loop = true; music.volume = 0.35; }
  if (music.paused){ music.play().catch(()=>{}); toast("Focus music on", "study"); } else { music.pause(); toast("Focus music off"); }
  $$("[data-music]").forEach(b => b.classList.toggle("on", musicOn()));
}
document.addEventListener("click", e => {
  if (e.target.closest("[data-music]")) toggleMusic();
  const sx = e.target.closest("[data-sfx]");
  if (sx){ sfxOn = !sfxOn; LS("bp_sfx", sfxOn ? "1" : "0"); sx.innerHTML = ic(sfxOn?"bell":"belloff") + "<span>Quiz sounds: " + (sfxOn?"on":"off") + "</span>"; }
});

/* ---------- toast ---------- */
function toast(m, e){ const t = document.createElement("div"); t.className="toast"; t.textContent=m; if (e) t.insertAdjacentHTML("afterbegin", emo(e, "te")); document.body.appendChild(t); setTimeout(()=>t.remove(), 2600); }

/* ---------- landing ---------- */
const lpC = $("#lpCareers");
if (lpC) lpC.innerHTML = D.careers.map(c => `<div class="card cchip">${tl(CARI[D.careers.indexOf(c)], CARC[D.careers.indexOf(c)])}<b>${esc(c.name)}</b><span>${esc(c.time)}</span></div>`).join("");
const nav = $("#lpnav");
const PV = {
  practise: {
    acc: ["Accountancy · Admission of a Partner","Premium for goodwill is shared by old partners in…",["Old ratio","Sacrificing ratio","New ratio"],1,"Old partners are paid in the ratio they give up."],
    bst: ["BST · Principles of Management","'Scalar chain' is a principle given by…",["Taylor","Fayol","Drucker"],1,"It is one of Fayol's 14 principles."],
    eco: ["Economics · Income and Employment","If MPC = 0.8, the multiplier is…",["4","5","8"],1,"k = 1 ÷ (1 − 0.8) = 5"]
  },
  plan: {
    acc: ["Accountancy plan","9 hrs per chapter · 12 chapters",[["Week 1","Partnership basics + Goodwill"],["Week 2","Admission + Retirement"],["Week 3","Share capital + Debentures"]]],
    bst: ["Business Studies plan","5 hrs per chapter · 12 chapters",[["Week 1","Nature of Mgmt + Principles"],["Week 2","Planning + Organising"],["Week 3","Staffing + Directing"]]],
    eco: ["Economics plan","6 hrs per chapter · 11 chapters",[["Week 1","National Income + Money & Banking"],["Week 2","Income & Employment + Budget"],["Week 3","BoP + Indian Economy 1950–90"]]]
  },
  learn: {
    acc: ["Accountancy lectures","Every chapter, one-shot and full, inside the site"],
    bst: ["Business Studies lectures","Watch, then take the chapter MCQs"],
    eco: ["Economics lectures","Macro + Indian Economic Development"]
  }
};
let pvTab = "practise", pvSub = "acc";
function drawPv(){
  const el = $("#orbPv"); if (!el) return;
  $$("[data-pt]").forEach(b => b.classList.toggle("on", b.dataset.pt === pvTab));
  $$("[data-orb]").forEach(b => b.classList.toggle("on", b.dataset.orb === pvSub));
  const d = PV[pvTab][pvSub];
  if (pvTab === "practise") el.innerHTML = `<div class="card"><span class="k">${esc(d[0])}</span><div style="font-weight:600;margin:6px 0 8px">${esc(d[1])}</div>${d[2].map((o,i)=>`<div class="opt ${i===d[3]?"ok":""}"><i>${i===d[3]?"✓":"ABC"[i]}</i>${esc(o)}</div>`).join("")}<div class="why" style="margin:10px 0 0">${esc(d[4])}</div></div>`;
  else if (pvTab === "plan") el.innerHTML = `<div class="card"><span class="k">${esc(d[0])}</span><div style="font-weight:600;margin:6px 0 10px">${esc(d[1])}</div>${d[2].map(w=>`<div class="pl-r"><span class="dt" style="background:var(--gold)"></span><b style="min-width:64px">${w[0]}</b>${esc(w[1])}</div>`).join("")}<div class="rc warn" style="margin:12px 0 0;padding:10px 14px;font-size:14.5px"><b>Reality check:</b> tells you if your hours are enough.</div></div>`;
  else el.innerHTML = `<div class="card" style="display:flex;gap:16px;align-items:center"><div class="player" style="width:180px;flex:none;display:grid;place-items:center;color:#fff;font-size:30px;background:linear-gradient(135deg,#0B2148,#2a3f7a)">▶</div><div><span class="k">${esc(d[0])}</span><div style="font-weight:600;margin:6px 0">${esc(d[1])}</div><span class="mu" style="font-size:14px">No ads. No leaving the site.</span></div></div>`;
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-pt]"); if (t){ pvTab = t.dataset.pt; drawPv(); }
  const o = e.target.closest("[data-orb]"); if (o){ pvSub = o.dataset.orb; drawPv(); }
});
drawPv();
window.addEventListener("scroll", () => nav && nav.classList.toggle("sc", scrollY > 10), { passive: true });

/* ---------- auth ---------- */
let aView = "signup";
function openAuth(v){ aView = v; drawAuth(); $("#auth").classList.remove("hide"); setTimeout(()=>{ const i=$("#aF input:not([type=radio])"); i&&i.focus(); }, 50); }
function closeAuth(){ $("#auth").classList.add("hide"); }
function drawAuth(){
  const su = aView === "signup", rs = aView === "reset", np = aView === "newpw";
  $("#aT").textContent = su ? "Create your account" : rs ? "Reset your password" : np ? "Set a new password" : "Welcome back";
  $("#aS").textContent = su ? "Takes a minute. You'll only see what fits your class." : rs ? "We'll email you a link to set a new password." : np ? "Choose a new password for your account." : "Sign in to pick up where you left off.";
  $$(".atabs button").forEach(b => b.classList.toggle("on", b.dataset.av === aView));
  $(".atabs").classList.toggle("hide", rs || np);
  $("#aF [name=email]").closest(".fld").classList.toggle("hide", np);
  $$("#aF .su").forEach(el => el.classList.toggle("hide", !su));
  $("#aF .pw").classList.toggle("hide", rs);
  $("#aF .si").classList.toggle("hide", aView !== "signin");
  $("#aF [name=pw]").autocomplete = su ? "new-password" : "current-password";
  $("#aB").textContent = su ? "Create account" : rs ? "Send reset link" : np ? "Save new password" : "Sign in";
  msg("");
}
function msg(t, ok){ const m=$("#aM"); m.textContent=t; m.className="amsg "+(ok?"ok":"err")+(t?"":" hide"); }
document.addEventListener("click", e => {
  const a = e.target.closest("[data-auth]"); if (a){ e.preventDefault(); openAuth(a.dataset.auth); }
  const v = e.target.closest("[data-av]"); if (v){ e.preventDefault(); aView = v.dataset.av; drawAuth(); }
  if (e.target.closest("[data-close]") || e.target.id === "auth") closeAuth();
  if (e.target.closest("[data-out]")) signOut();
});
$("#aF").addEventListener("submit", async e => {
  e.preventDefault();
  if (!sb) return msg("Sign-in is not connected yet.");
  const f = e.target, email = f.email.value.trim(), pw = f.pw.value;
  if (aView === "newpw"){
    if (pw.length < 6) return msg("Password must be at least 6 characters.");
    const { error } = await sb.auth.updateUser({ password: pw });
    if (error) return msg(error.message);
    closeAuth(); toast("Password updated"); aView = "signin"; const { data } = await sb.auth.getSession(); if (data.session && !user) enter(data.session); return;
  }
  const name = f.name.value.trim(), phone = f.phone.value.replace(/[^0-9+]/g,""), klass = (f.querySelector("[name=klass]:checked")||{}).value || "12";
  if (!/^\S+@\S+\.\S+$/.test(email)) return msg("Please enter a valid email.");
  if (aView === "signup"){
    if (name.length < 2) return msg("Please enter your name.");
    if (!/^(\+91)?[6-9][0-9]{9}$/.test(phone) && !/^\+[0-9]{10,15}$/.test(phone)) return msg("Please enter a valid 10-digit mobile number.");
  }
  if (aView !== "reset" && pw.length < 6) return msg("Password must be at least 6 characters.");
  const b = $("#aB"); b.disabled = true; const old = b.textContent; b.textContent = "Please wait…";
  try{
    let r;
    if (aView === "signup"){
      r = await sb.auth.signUp({ email, password: pw, options: { data: { name, phone, klass }, emailRedirectTo: location.origin } });
      if (!r.error && !r.data.session){ msg("Almost done! Check your inbox and tap the link to confirm your email, then sign in.", true); aView="signin"; setTimeout(drawAuth, 4000); }
    } else if (aView === "signin"){
      r = await sb.auth.signInWithPassword({ email, password: pw });
    } else {
      r = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
      if (!r.error) msg("Check your inbox for the reset link.", true);
    }
    if (r && r.error){
      const m = r.error.message || "";
      msg(/Invalid login/i.test(m) ? "Wrong email or password." : /registered/i.test(m) ? "This email already has an account. Please sign in." : /confirm/i.test(m) ? "Please confirm your email first (check your inbox)." : m);
    }
  }catch(err){ msg("Something went wrong. Please try again."); }
  b.disabled = false; b.textContent = old;
});
async function signOut(){ if (sb) await sb.auth.signOut(); user = null; showLanding(); }

/* ---------- boot ---------- */
function showLanding(){ $("#app").classList.add("hide"); $("#lp").classList.remove("hide"); }
let booted = false;
async function enter(session){
  user = session.user; closeAuth();
  loadLocal(); await loadCloud();
  const md = user.user_metadata || {};
  if (!booted){
    booted = true;
    try{ await sb.rpc("record_login", { p_name: md.name || null, p_class: md.klass || null, p_phone: md.phone || null }); }catch(e){}
  }
  try{ const { data } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle(); profile = data; }catch(e){}
  try{ const { data } = await sb.rpc("is_admin"); window.__adm = data === true; }catch(e){}
  if (!S._init){ S.klass = (profile && profile.klass) || md.klass || "12"; S._init = true; save(); }
  $("#lp").classList.add("hide"); $("#app").classList.remove("hide");
  route();
}
if (sb){
  sb.auth.getSession().then(({ data }) => data.session ? enter(data.session) : showLanding());
  sb.auth.onAuthStateChange((ev, s) => { if (ev === "SIGNED_IN" && s && !user && aView !== "newpw") enter(s); if (ev === "PASSWORD_RECOVERY") setTimeout(() => openAuth("newpw"), 300); });
} else showLanding();


/* ---------- navigation ---------- */
const TABS = [
  ["home","home","Home"],["practice","target","Practice"],["papers","file","Papers"],["plan","cal","Plan"],["learn","play","Lectures"],["cuet","cap","CUET"],["careers","compass","Careers"]
];
function drawNav(cur){
  $("#sNav").innerHTML = TABS.map(([k,e,l]) => `<button class="nv${k===cur?" on":""}" data-go="${k}"><span class="e">${i3(e,"n3")}</span>${l}</button>`).join("");
  $("#bNav").innerHTML = TABS.map(([k,e,l]) => `<button class="${k===cur?"on":""}" data-go="${k}"><span class="e">${i3(e,"n3")}</span>${l}</button>`).join("");
  const nm = uName();
  $("#sMe").innerHTML = `<span class="avb" style="display:grid;place-items:center">${esc((nm||"?").charAt(0).toUpperCase())}</span><div><b>${esc(nm)}</b>Class ${esc(S.klass)} · Commerce</div>`;
}
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g){ e.preventDefault(); location.hash = g.dataset.go; }
});
window.addEventListener("hashchange", () => user && route());
let qz = null;
function route(){
  if (typeof ctTimer !== "undefined"){ clearInterval(ctTimer); if (ct && !ct.done && !(location.hash||"").startsWith("#cuet/")) ct = null; }
  const h = (location.hash || "#home").slice(1).split("/");
  const tab = TABS.some(t => t[0] === h[0]) ? h[0] : "home";
  drawNav(tab);
  const V = { home, practice, papers, plan, learn, careers, cuet }[tab];
  $("#view").innerHTML = ""; V(h.slice(1));
  window.scrollTo(0, 0);
}
const subjects = () => D.subjects[S.klass] || D.subjects["12"];
function uName(){ return (profile && profile.name) || (user.user_metadata||{}).name || user.email; }
function top(title, sub){
  const ini = (uName()||"?").trim().charAt(0).toUpperCase();
  return `<div class="top"><div><h1>${title}</h1>${sub?`<p class="mu" style="margin-top:6px">${sub}</p>`:""}</div>
  <div class="r">
    <div class="rel"><button class="chip g" data-km><span class="kw">Class </span>${S.klass} ▾</button>
      <div class="menu kmenu hide" id="kMenu"><div class="hd">Switch class</div>${["11","12"].map(k=>`<button data-setk="${k}">${k===S.klass?"✓ ":""}Class ${k}</button>`).join("")}</div></div>
    <button class="tg mode mus ${musicOn()?"on":""}" data-music aria-label="Focus music" title="Focus music">${ic("head")}</button>
    <button class="tg mode" data-mode aria-label="Light or dark"><svg class="ic i-m"><use href="#i-moon"/></svg><svg class="ic i-s"><use href="#i-sun"/></svg></button>
    <div class="rel"><button class="avb" data-am aria-label="Account">${esc(ini)}</button>
      <div class="menu hide" id="aMenu"><div class="hd"><b>${esc(uName())}</b>${esc(user.email)}</div><button data-sfx>${ic(sfxOn?"bell":"belloff")}<span>Quiz sounds: ${sfxOn?"on":"off"}</span></button>${window.__adm?`<a href="/admin">${ic("bars")}Admin dashboard</a>`:""}<button data-out>${ic("out")}Sign out</button></div></div>
  </div></div>`;
}
document.addEventListener("click", async e => {
  const km = e.target.closest("[data-km]"), am = e.target.closest("[data-am]");
  const k = $("#kMenu"), a = $("#aMenu");
  if (k) k.classList.toggle("hide", !km || !k.classList.contains("hide"));
  if (a) a.classList.toggle("hide", !am || !a.classList.contains("hide"));
  const sk = e.target.closest("[data-setk]");
  if (sk && sk.dataset.setk !== S.klass){
    const n = sk.dataset.setk; S.klass = n; save();
    if (sb) try{ await sb.rpc("set_class", { p_class: n }); }catch(er){}
    toast("Switched to Class " + n); route();
  }
});

/* ---------- helpers ---------- */
function chStats(){
  let att=0, cor=0, chs=0; const list=[];
  subjects().forEach(s => s.chapters.forEach(c => {
    const r = S.quiz[S.klass+"/"+s.id+"/"+c.id];
    if (r){ att+=r.total; cor+=r.best; chs++; list.push({ s, c, pct: Math.round(100*r.best/r.total) }); }
  }));
  return { att, cor, chs, list };
}
const ring = (pct, txt) => `<div class="ring" style="--p:${pct}%"><span>${txt}</span></div>`;

/* ---------- HOME ---------- */
function home(){
  const nm = ((profile && profile.name) || (user.user_metadata||{}).name || "").split(" ")[0];
  const st = chStats(), acc = st.att ? Math.round(100*st.cor/st.att) : 0;
  const total = subjects().reduce((a,s)=>a+s.chapters.length,0);
  const weak = st.list.filter(x=>x.pct<60).sort((a,b)=>a.pct-b.pct).slice(0,4);
  const untried = []; subjects().forEach(s=>s.chapters.forEach(c=>{ if(!S.quiz[S.klass+"/"+s.id+"/"+c.id] && untried.length<4) untried.push({s,c}); }));
  const hr = new Date().getHours(), greet = hr<12?"Good morning":hr<17?"Good afternoon":"Good evening";
  const thisWeek = S.plan && S.plan.weeks ? S.plan.weeks.find(w => new Date(w.end) >= new Date()) : null;
  const is12 = S.klass === "12";
  const dl = daysTo(BOARD), sn = S.streak.n||0;
  const bud = !st.att ? ["wave", "Hi, main Sikka hoon, tumhara study buddy.", "Chalo, pehla chapter try karte hain. 5 minute lagenge.", "practice", "Start my first quiz"]
    : sn>=3 ? ["fire", sn+"-day streak. Aag laga di!", "Aaj ka ek quiz karo aur streak zinda rakho.", "practice", "Keep it going"]
    : weak.length ? ["think", "Ek chapter thoda weak lag raha hai.", esc(weak[0].c.name)+" abhi "+weak[0].pct+"% par hai. 10 minute do, theek ho jayega.", "practice/"+weak[0].s.id+"/"+weak[0].c.id, "Fix it now"]
    : !S.plan ? ["sleep", "Plan abhi so raha hai.", "2 minute mein apna study plan banao, phir main roz yaad dilaunga.", "plan", "Make my plan"]
    : is12 && dl<=60 ? ["nervous", "Sirf "+dl+" din bache hain.", "Tension nahi, bas roz ek chapter. Aaj kaunsa?", "practice", "Pick a chapter"]
    : acc>=75 ? ["cool", "Accuracy "+acc+"%. Kya baat hai!", "Ab ek sample paper try karo, exam jaisa feel aayega.", "papers", "Open sample papers"]
    : ["strong", "Roz thoda, result bada.", "Aaj ek naya chapter practise karo.", "practice", "Let's go"];
  $("#view").innerHTML = top(`${greet}${nm?", "+esc(nm):""}`, is12 ? "Board exams are coming. Let's make today count." : "Class 11 is where your Class 12 marks are really made.") + `
  <div class="card bud">${emo(bud[0],"be")}<div class="bb"><b>${bud[1]}</b><p>${bud[2]}</p></div><button class="btn sm" data-go="${bud[3]}">${bud[4]} →</button></div>
  <div class="grid g3">
    <div class="card pad hcd">${i3(is12?"clock":"rocket","hcd3")}${is12
      ? `<span class="mu" style="font-size:14px;text-transform:uppercase;letter-spacing:.08em">Class 12 boards begin in</span><div class="big" style="margin:8px 0">${daysTo(BOARD)} days</div><span class="mu">16 Feb 2027 · check your admit card for your subject dates</span>`
      : `<span class="mu" style="font-size:14px;text-transform:uppercase;letter-spacing:.08em">Your goal this year</span><div class="big" style="margin:8px 0;font-size:40px">Build the base</div><span class="mu">Journal, ledger, demand-supply: Class 12 stands on these.</span>`}</div>
    <div class="card pad stat" style="display:flex;gap:18px;align-items:center">${ring(acc, acc+"%")}<div><b>${st.att}</b><span>MCQs answered · accuracy ${acc}%</span></div></div>
    <div class="card pad stat"><b>${st.chs}<span style="font-size:20px;color:var(--mu)"> / ${total}</span></b><span>chapters practised</span><div style="margin-top:10px;font-size:15px;display:flex;align-items:center;gap:8px">${tl("flame","org","xs")}<b style="font-family:var(--sans);font-size:15px;display:inline">${S.streak.n||0}-day</b> streak</div></div>
  </div>

  <div class="sh"><h3>This week's plan</h3><button data-go="plan">${S.plan?"Open plan":"Make a plan"} →</button></div>
  ${thisWeek ? `<div class="card wk"><h4><span>${esc(thisWeek.label)}</span><span class="mu" style="font-weight:500">${esc(thisWeek.range)}</span></h4><ul>${thisWeek.items.map(i=>`<li><span class="tag">${esc(i.s)}</span>${esc(i.c)}</li>`).join("")}</ul></div>`
    : `<div class="card pad" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">${emo("sleep","se")}<div style="flex:1"><b>No plan yet.</b><p class="mu">Tick what you've finished and find out if your hours are enough.</p></div><button class="btn sm" data-go="plan">Make my plan</button></div>`}

  <div class="sh"><h3>${weak.length ? "Your weak chapters" : "Start practising"}</h3><button data-go="practice">All chapters →</button></div>
  <div class="chl">${(weak.length ? weak.map(x=>chRow(x.s,x.c)) : untried.map(x=>chRow(x.s,x.c))).join("")}</div>

  <div class="sh"><h3>Jump in</h3></div>
  <div class="grid g4">
    <div class="card qk" data-go="practice">${tl("target","acc")}<b>Chapter MCQs</b><span>Instant check with reasons</span></div>
    <div class="card qk" data-go="papers">${tl("file","bst")}<b>Sample papers</b><span>${is12?"Official CBSE, 3 sessions":"Textbooks and syllabus"}</span></div>
    <div class="card qk" data-go="learn">${tl("play","eco")}<b>Lectures</b><span>Watch inside the site</span></div>
    <div class="card qk" data-go="careers">${tl("compass","nv")}<b>After 12th</b><span>CA, CS, BBA, law and more</span></div>
  </div>`;
}
function chRow(s, c, i){
  const r = S.quiz[S.klass+"/"+s.id+"/"+c.id];
  const pct = r ? Math.round(100*r.best/r.total) : null;
  return `<div class="card ch" data-go="practice/${s.id}/${c.id}">${tl(SUBI[s.id], s.id)}<span class="nm">${esc(c.name)}<br><span class="mu" style="font-size:13px">${esc(s.name)} · ${c.q.length} MCQs</span></span><span class="sc ${pct===null?"":pct>=70?"hi":pct<50?"lo":""}">${pct===null?"Not tried":"Best "+pct+"%"}</span></div>`;
}

/* ---------- PRACTICE ---------- */
let curSub = null;
function practice(args){
  const subs = subjects();
  if (args[0] && args[1]){
    const s = subs.find(x=>x.id===args[0]), c = s && s.chapters.find(x=>x.id===args[1]);
    if (s && c) return startQuiz(s, c, args[2] === "wrong");
  }
  curSub = subs.find(x=>x.id===args[0]) || subs.find(x=>x.id===curSub?.id) || subs[0];
  $("#view").innerHTML = art("s_desk", top("Practice", "Pick a chapter. Every answer comes with a one-line reason.")) + `
  <div class="stabs">${subs.map(s=>`<button class="${s.id===curSub.id?"on":""}" data-go="practice/${s.id}">${ic(SUBI[s.id])}${s.name}</button>`).join("")}</div>
  <div class="chl">${curSub.chapters.map((c,i)=>chRow(curSub,c,i)).join("")}</div>`;
}
function startQuiz(s, c, wrongOnly){
  const key = S.klass+"/"+s.id+"/"+c.id;
  let idx = c.q.map((_,i)=>i);
  if (wrongOnly && S.quiz[key] && S.quiz[key].wrong && S.quiz[key].wrong.length) idx = S.quiz[key].wrong.slice();
  qz = { s, c, key, idx, at: 0, ok: 0, wrong: [], picked: null };
  drawQ();
}
function drawQ(){
  const { s, c, idx, at } = qz;
  if (at >= idx.length) return drawResult();
  const [q, opts, ans, why] = c.q[idx[at]];
  const p = qz.picked;
  $("#view").innerHTML = `<div class="quiz">
    <button class="chip" data-go="practice/${s.id}">← ${esc(s.name)}</button>
    <h2 style="font-size:28px;margin-top:18px">${esc(c.name)}</h2>
    <div style="display:flex;justify-content:space-between" class="mu"><span>Question ${at+1} of ${idx.length}</span><span>✓ ${qz.ok}</span></div>
    <div class="qbar"><i style="width:${100*at/idx.length}%"></i></div>
    <div class="qq">${esc(q)}</div>
    ${opts.map((o,i)=>{ let cls=""; if(p!==null){ if(i===ans) cls="ok"; else if(i===p) cls="no"; }
      return `<button class="qo ${cls}" data-pick="${i}" ${p!==null?"disabled":""}><i>${p!==null&&i===ans?"✓":p!==null&&i===p?"✗":"ABCD"[i]}</i>${esc(o)}</button>`; }).join("")}
    ${p!==null ? `<div class="why ${p===ans?"ok":"no"}">${emo(p===ans?(qz.run>=3?"fire":qz.emo):"oops","qe")}<div><b>${esc(qz.say)} </b>${esc(why)}</div></div><button class="btn" id="qNext">${at+1<idx.length?"Next question":"See my score"} →</button>` : ""}
  </div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pick]");
  if (b && qz && qz.picked === null){
    qz.picked = +b.dataset.pick;
    const ans = qz.c.q[qz.idx[qz.at]][2];
    if (qz.picked === ans){ qz.ok++; qz.run = (qz.run||0) + 1; qz.emo = pick(["party","cool","strong","wow"]); qz.say = qz.run>=3 ? (qz.run===3?FUN.run[0]:qz.run+" in a row. "+pick(FUN.run.slice(1))) : pick(FUN.ok); sfx("correct"); if (qz.run>=3) confetti(22); }
    else { qz.run = 0; qz.say = pick(FUN.no); qz.wrong.push(qz.idx[qz.at]); sfx("wrong"); }
    drawQ(); const n=$("#qNext"); n && n.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  if (e.target.closest("#qNext")){ qz.at++; qz.picked = null; drawQ(); }
});
function drawResult(){
  const { s, c, key, idx, ok, wrong } = qz, tot = idx.length, pct = Math.round(100*ok/tot);
  const full = tot === c.q.length;
  if (full){ const prev = S.quiz[key]; S.quiz[key] = { best: Math.max(ok, prev?prev.best:0), total: tot, last: ok, wrong, at: Date.now() }; }
  else if (S.quiz[key]) S.quiz[key].wrong = wrong;
  bumpStreak(); save(); sfx("finish");
  const line = pct===100?"Perfect score! Full marks, full swag.":pct>=70?"Solid. Keep this chapter warm with a quick retry later.":pct>=40?"Getting there. Retry the ones you missed.":"This one needs a re-read. Watch the lecture, then try again.";
  $("#view").innerHTML = `<div class="quiz"><div class="card res">
    ${emo(pct===100?"wow":pct>=70?"trophy":pct>=40?"strong":"study","rese")}${ring(pct, ok+"/"+tot)}<h2 style="font-size:30px">${pct}%</h2><p class="mu" style="margin:8px 0 22px">${esc(c.name)} · ${line}</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      ${wrong.length?`<button class="btn" data-go="practice/${s.id}/${c.id}/wrong">Retry ${wrong.length} wrong</button>`:""}
      <button class="btn o" data-go="practice/${s.id}">Back to chapters</button>
      <button class="btn o" data-go="learn/${s.id}">Watch lecture</button>
    </div></div></div>`;
}

/* ---------- PAPERS ---------- */
function papers(){
  if (S.klass !== "12"){
    $("#view").innerHTML = top("Papers & books", "CBSE releases sample papers only for Class 12. For Class 11, your school exams follow the NCERT books.") + `
    <div class="grid g3">${[["book","Accountancy","Financial Accounting Part I & II","acc"],["brief","Business Studies","NCERT Class 11","bst"],["trend","Economics","Statistics + Indian Economic Development / Microeconomics","eco"]].map(([e,n,b,c])=>`<div class="card pad">${tl(e,c)}<h3 style="margin:8px 0 4px">${n}</h3><p class="mu" style="font-size:15px;margin-bottom:12px">${b}</p><a class="lk" href="https://ncert.nic.in/textbook.php" target="_blank" rel="noopener">NCERT textbooks ↗</a></div>`).join("")}</div>
    <div class="sh"><h3>Syllabus</h3></div>
    <div class="card pad"><p>Check the current CBSE curriculum for Class 11 on the official CBSE Academic site.</p><a class="lk" style="margin-top:10px" href="https://cbseacademic.nic.in/curriculum_2027.html" target="_blank" rel="noopener">CBSE curriculum ↗</a></div>
    <div class="note" style="margin-top:18px"><b>Tip:</b> practise the chapter MCQs after every school test. Those chapters come back in Class 12.</div>`;
    return;
  }
  $("#view").innerHTML = top("Sample papers", "Official CBSE sample question papers and marking schemes. Opens on the CBSE website.") + `
  <div class="note" style="margin-bottom:18px"><b>Do it like the real thing:</b> 3 hours, no phone, then check with the marking scheme. Note which questions cost you marks.</div>
  <div class="card" style="overflow-x:auto"><table class="tbl"><tr><th>Subject</th>${D.samplePapers.map(y=>`<th>${y.year}</th>`).join("")}</tr>
  ${D.sqpSubjects.map(s=>`<tr><td style="white-space:nowrap"><span class="sub">${tl(SQPI[s.name][0], SQPI[s.name][1], "xs")}${s.name}</span></td>${D.samplePapers.map(y=>`<td style="white-space:nowrap"><a class="lk" href="${y.base}${s.file}-SQP.pdf" target="_blank" rel="noopener">Paper</a><a class="lk" href="${y.base}${s.file}-MS.pdf" target="_blank" rel="noopener">Answers</a></td>`).join("")}</tr>`).join("")}
  </table></div>
  <p class="mu" style="margin-top:12px;font-size:14px">Source: cbseacademic.nic.in</p>`;
}

/* ---------- PLAN ---------- */
function plan(args){
  const subs = subjects();
  const P = S.plan || { done: {}, wd: 3, we: 5, exam: S.klass==="12" ? D.boardStart : "", best: "Evening" };
  if (args[0] === "edit" || !S.plan || !S.plan.weeks){
    const minD = new Date().toISOString().slice(0,10);
    $("#view").innerHTML = art("s_plan", top("Your study plan", "Four quick steps. We'll tell you honestly if your time is enough.")) + `
    <form class="pf" id="pF">
      <div class="card"><h3>1 · When is your exam?</h3>
        <label class="fld"><span>${S.klass==="12"?"Board exams start (change it if you're planning for pre-boards)":"Your final school exam"}</span><input type="date" name="exam" min="${minD}" value="${esc(P.exam||"")}" required></label></div>
      <div class="card"><h3>2 · Tick the chapters you've already finished</h3>
        ${subs.map(s=>`<p style="font-weight:700;margin:14px 0 6px"><span class="sub">${tl(SUBI[s.id], s.id, "xs")}${s.name}</span></p><div class="cks">${s.chapters.map(c=>`<label class="ck"><input type="checkbox" name="d" value="${s.id}/${c.id}" ${P.done[s.id+"/"+c.id]?"checked":""}>${esc(c.name)}</label>`).join("")}</div>`).join("")}</div>
      <div class="card"><h3>3 · How many hours can you really study?</h3>
        <div class="grid g2"><label class="fld"><span>On a school day (after school + tuition)</span><input type="number" name="wd" min="0" max="14" step="0.5" value="${P.wd}"></label>
        <label class="fld"><span>On a Sunday / holiday</span><input type="number" name="we" min="0" max="16" step="0.5" value="${P.we}"></label></div></div>
      <div class="card"><h3>4 · When do you focus best?</h3>
        <div class="seg">${["Morning","Afternoon","Evening","Late night"].map(t=>`<label><input type="radio" name="best" value="${t}" ${P.best===t?"checked":""}><div>${t}</div></label>`).join("")}</div></div>
      <button class="btn">Show my reality check →</button>
    </form>`;
    $("#pF").addEventListener("submit", ev => {
      ev.preventDefault(); const f = ev.target;
      const exam = f.exam.value; if (!exam) return toast("Pick your exam date");
      const done = {}; $$("[name=d]:checked", f).forEach(x=>done[x.value]=1);
      S.plan = buildPlan({ exam, done, wd: +f.wd.value||0, we: +f.we.value||0, best: (f.querySelector("[name=best]:checked")||{}).value||"Evening" });
      save(); location.hash = "plan"; route();
    });
    return;
  }
  const R = S.plan;
  const cls = R.ratio >= 1.15 ? "good" : R.ratio >= 0.9 ? "warn" : "bad";
  const head = cls==="good" ? "You're on track" : cls==="warn" ? "Tight, but doable" : "Not enough time at this pace";
  const advice = cls==="good" ? `You have about ${R.avail} hours and need ${R.need}. Use the extra time for a second revision and full sample papers.`
    : cls==="warn" ? `You need ${R.need} hours and have about ${R.avail}. Add ${Math.max(1, Math.ceil((R.need*1.1-R.avail)/Math.max(1,R.weeksN)))} hour(s) a week, and keep Sundays for revision.`
    : `You need ${R.need} hours but have only about ${R.avail}. Add ${Math.ceil((R.need-R.avail)/Math.max(1,R.days))} more hour(s) a day, or focus first on the high-weightage chapters.`;
  $("#view").innerHTML = top("Your study plan", `${R.days} days to go · best focus time: ${esc(R.best)}`) + `
  <div class="rc ${cls}"><h3>${head}</h3><p>${advice}</p>
    <div class="bars">${R.subs.map(s=>`<div class="bar"><span>${esc(s.name)}</span><div class="t"><i style="width:${s.pct}%;background:${s.col}"></i></div><span>${s.pct}% done</span></div>`).join("")}</div></div>
  <div style="display:flex;gap:10px;margin-bottom:22px;flex-wrap:wrap"><button class="btn o sm" data-go="plan/edit">Update my plan</button><button class="btn o sm" onclick="print()">Print</button><button class="btn o sm" data-music>${ic("head")} Study with focus music</button></div>
  ${R.weeks.map(w=>`<div class="card wk"><h4><span>${esc(w.label)}</span><span class="mu" style="font-weight:500">${esc(w.range)}</span></h4>${w.items.length?`<ul>${w.items.map(i=>`<li><span class="tag">${esc(i.s)}</span>${esc(i.c)}</li>`).join("")}</ul>`:`<p class="mu">Catch-up week: finish anything pending.</p>`}</div>`).join("")}`;
}
function buildPlan(P){
  const subs = subjects(), exam = new Date(P.exam+"T00:00:00");
  const days = Math.max(1, daysTo(exam)), weeksN = Math.max(1, Math.ceil(days/7));
  const avail = Math.round(days*(6/7)*P.wd + days*(1/7)*P.we);
  const cols = { acc:"#F2B10C", bst:"#0B2148", eco:"#1E8E5A" };
  let need = 0; const queue = [];
  const subOut = subs.map(s => {
    const left = s.chapters.filter(c => !P.done[s.id+"/"+c.id]);
    left.forEach(c => queue.push({ s: s.name, sid: s.id, c: c.name, h: D.chapterHours[s.id]||6 }));
    need += left.length * (D.chapterHours[s.id]||6);
    return { name: s.name, pct: Math.round(100*(s.chapters.length-left.length)/s.chapters.length), col: cols[s.id]||"#888" };
  });
  const revHours = subs.reduce((a,s)=>a+s.chapters.length*2,0); need += revHours;
  // interleave subjects so each week mixes them
  const bySub = {}; queue.forEach(q => (bySub[q.sid] = bySub[q.sid] || []).push(q));
  const mixed = []; let more = true;
  while (more){ more = false; Object.values(bySub).forEach(a => { if (a.length){ mixed.push(a.shift()); more = true; } }); }
  const revW = weeksN >= 6 ? 2 : weeksN >= 3 ? 1 : 0, learnW = Math.max(1, weeksN - revW);
  const per = mixed.length / learnW;
  const fmt = d => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const weeks = [];
  for (let i = 0; i < weeksN; i++){
    const st = new Date(Date.now() + i*7*864e5), en = new Date(Math.min(exam - 864e5, st.getTime() + 6*864e5));
    if (st > exam) break;
    const isRev = i >= learnW;
    const items = isRev ? subs.map(s => ({ s: s.name, c: i === weeksN-1 ? "Full sample paper + marking scheme check" : "Revise all chapters + chapter MCQs" })) : mixed.slice(Math.round(i*per), Math.round((i+1)*per)).map(q => ({ s: q.s, c: q.c }));
    weeks.push({ label: isRev ? `Week ${i+1} · Revision` : `Week ${i+1}`, range: `${fmt(st)} – ${fmt(en)}`, end: en.toISOString(), items });
  }
  return Object.assign({}, P, { days, weeksN, avail, need, ratio: need ? avail/need : 9, subs: subOut, weeks });
}

/* ---------- LECTURES ---------- */
let lecSel = null;
function learn(args){
  const subs = subjects(), L = (D.lectures[S.klass]||{});
  const s = subs.find(x=>x.id===args[0]) || subs[0];
  const lx = L[s.id] || { courses: [], videos: {} };
  if (!lecSel || lecSel.k !== S.klass+s.id) lecSel = { k: S.klass+s.id, course: 0, ch: null };
  const course = lx.courses[lecSel.course] || lx.courses[0];
  const vid = lecSel.ch && lx.videos[lecSel.ch];
  const src = vid ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?rel=0&modestbranding=1`
    : course ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(course.list)}&rel=0&modestbranding=1` : "";
  const chName = lecSel.ch ? (s.chapters.find(c=>c.id===lecSel.ch)||{}).name : null;
  $("#view").innerHTML = top("Lectures", "Watch right here. Pick a chapter, or play the full course and choose from its list.") + `
  <div class="stabs">${subs.map(x=>`<button class="${x.id===s.id?"on":""}" data-go="learn/${x.id}">${ic(SUBI[x.id])}${x.name}</button>`).join("")}</div>
  <div class="lec">
    <div>
      <div class="player">${src?`<iframe src="${src}" title="${esc(chName||s.name)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`:""}</div>
      <div class="nowp"><div><span class="mu" style="font-size:13px;text-transform:uppercase;letter-spacing:.08em">Now playing</span><br><b>${esc(chName || (course? course.name : s.name))}</b></div>
        ${lecSel.ch?`<a class="btn sm" data-go="practice/${s.id}/${lecSel.ch}">${ic("target")} Take chapter MCQs</a>`:""}</div>
      ${lx.courses.length>1||lecSel.ch?`<div class="tpills"><span class="mu" style="font-size:14px;align-self:center">Full course:</span>${lx.courses.map((c,i)=>`<button class="${!lecSel.ch&&i===lecSel.course?"on":""}" data-course="${i}">${esc(c.by)}</button>`).join("")}</div>`:""}
      <p class="mu" style="font-size:13px;margin-top:10px">Lectures are free YouTube videos by the teachers named, played inside BoardprepX.</p>
    </div>
    <div class="card clist">
      <button class="cl ${!lecSel.ch?"on":""}" data-course="${lecSel.course}"><span class="pi">▶</span><span>Full course playlist<small>${esc(course?course.by:"")} · all chapters</small></span></button>
      ${s.chapters.map((c,i)=>`<button class="cl ${lecSel.ch===c.id?"on":""}" data-lch="${c.id}" ${lx.videos[c.id]?"":"data-nov"}><span class="pi">${i+1}</span><span>${esc(c.name)}<small>${lx.videos[c.id]?"One-shot lecture":"Inside the full course playlist"}</small></span></button>`).join("")}
    </div>
  </div>`;
  learn._s = s.id;
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-course]"); if (c && lecSel){ lecSel.course = +c.dataset.course; lecSel.ch = null; learn([learn._s]); }
  const ch = e.target.closest("[data-lch]");
  if (ch && lecSel){
    if (ch.hasAttribute("data-nov")){ lecSel.ch = null; toast("Playing the full course: pick this chapter from the playlist"); }
    else lecSel.ch = ch.dataset.lch;
    learn([learn._s]); window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

/* ---------- CUET ---------- */
const CUET_SETS = [
  { id: "acc", name: "Accountancy", icon: "book", c: "acc", note: "Domain test · Class 12 NCERT" },
  { id: "bst", name: "Business Studies", icon: "brief", c: "bst", note: "Domain test · Class 12 NCERT" },
  { id: "eco", name: "Economics", icon: "trend", c: "eco", note: "Domain test · Class 12 NCERT" },
  { id: "gt", name: "General Test", icon: "calc", c: "nv", note: "Quant, reasoning, mental ability" },
  { id: "eng", name: "English", icon: "pen", c: "nv", note: "Language test · vocab and grammar" }
];
let ct = null, ctTimer = null;
function cuetPool(id){
  if (id === "gt" || id === "eng") return D.cuet[id].slice();
  const s = D.subjects["12"].find(x => x.id === id); const all = [];
  s.chapters.forEach(c => c.q.forEach(q => all.push(q.concat([c.name])))); return all;
}
function shuffle(a){ for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cuet(args){
  clearInterval(ctTimer);
  if (args[0] && CUET_SETS.some(x=>x.id===args[0])) return startCuet(args[0]);
  const best = S.cuet || {};
  $("#view").innerHTML = art("s_rocket", top("CUET-UG", "Practise like the real exam: timed sets with CUET marking (+5 right, −1 wrong).")) + `
  <div class="grid g3 cst">
    <div class="card pad stat"><span>Questions per paper</span><b>50</b><span>all compulsory · 60 min</span></div>
    <div class="card pad stat"><span>Marking</span><b>+5 / −1</b><span>0 for unanswered</span></div>
    <div class="card pad stat"><span>Subjects</span><b>Up to 5</b><span>languages + domain + General Test</span></div>
  </div>
  <p class="mu" style="font-size:13.5px;margin-top:10px">This is the CUET-UG 2026 pattern. NTA hasn't confirmed the 2027 pattern yet (changes like fewer questions and shorter papers have been discussed), so check <a href="https://cuet.nta.nic.in" target="_blank" rel="noopener" style="color:var(--goldt);font-weight:600">cuet.nta.nic.in</a> when the notice comes out.</p>

  <div class="sh"><h3>Timed practice sets</h3><span class="mu" style="font-size:14px">10 questions · 12 minutes</span></div>
  <div class="chl">${CUET_SETS.map(x=>{ const b = best[x.id]; return `<div class="card ch" data-go="cuet/${x.id}">${tl(x.icon, x.c)}<span class="nm">${x.name}<br><span class="mu" style="font-size:13px">${x.note}</span></span><span class="sc ${b?(b.best>=35?"hi":b.best<20?"lo":""):""}">${b?"Best "+b.best+"/50":"Start"}</span></div>`; }).join("")}</div>

  <div class="sh"><h3>Picking subjects for Commerce</h3></div>
  <div class="grid g2">
    <div class="card pad"><b>Usual Commerce combination</b><p class="mu" style="margin-top:6px">English + Accountancy + Business Studies + Economics, plus Maths/Applied Maths or the General Test. Many B.Com (Hons) and Economics (Hons) seats ask for Maths, so keep it if you can.</p></div>
    <div class="card pad"><b>Check before you fill the form</b><p class="mu" style="margin-top:6px">Each university and course sets its own required subjects. Open the eligibility page of the colleges you want, and match your CUET subjects to it.</p></div>
  </div>
  <div class="note" style="margin-top:18px"><b>How to use this:</b> finish your board chapters first. Domain questions come straight from the Class 12 NCERT books, so your board prep is your CUET prep. Use these sets for speed and accuracy under negative marking.</div>`;
}
function startCuet(id){
  const set = CUET_SETS.find(x=>x.id===id);
  ct = { set, qs: shuffle(cuetPool(id)).slice(0, 10), ans: {}, at: 0, end: Date.now() + 12*60*1000, done: false };
  drawCt(); ctTimer = setInterval(tickCt, 1000);
}
function tickCt(){
  if (!ct || ct.done){ clearInterval(ctTimer); return; }
  const left = Math.max(0, ct.end - Date.now()), el = $("#ctT");
  if (el){ const m = Math.floor(left/60000), sec = Math.floor(left/1000)%60; el.textContent = `${m}:${String(sec).padStart(2,"0")}`; el.classList.toggle("lo", left < 60000); }
  if (!left) submitCt();
}
function drawCt(){
  const { set, qs, at, ans } = ct, q = qs[at];
  $("#view").innerHTML = `<div class="quiz">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><button class="chip" data-go="cuet">← CUET</button><span class="ctt">${ic("clock")}<b id="ctT">12:00</b></span></div>
    <h2 style="font-size:28px;margin-top:18px">CUET · ${set.name}</h2>
    <div class="qnav">${qs.map((_,i)=>`<button class="${i===at?"on":""} ${ans[i]!==undefined?"done":""}" data-ctq="${i}">${i+1}</button>`).join("")}</div>
    <div class="qq" style="margin-top:18px">${esc(q[0])}</div>
    ${q[1].map((o,i)=>`<button class="qo ${ans[at]===i?"sel":""}" data-cta="${i}"><i>${"ABCD"[i]}</i>${esc(o)}</button>`).join("")}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
      ${at>0?`<button class="btn o sm" data-ctq="${at-1}">← Previous</button>`:""}
      ${ans[at]!==undefined?`<button class="btn o sm" data-ctclr>Clear answer</button>`:""}
      ${at<qs.length-1?`<button class="btn sm" data-ctq="${at+1}">Next →</button>`:""}
      <button class="btn nv sm" data-ctsub style="margin-left:auto">Submit test</button>
    </div>
    <p class="mu" style="font-size:13.5px;margin-top:14px">Not sure? Leave it blank. A wrong answer costs 1 mark; a blank costs nothing.</p>
  </div>`;
  tickCt();
}
function submitCt(){
  if (!ct || ct.done) return; ct.done = true; clearInterval(ctTimer);
  const { set, qs, ans } = ct; let r = 0, w = 0;
  qs.forEach((q,i) => { if (ans[i] === undefined) return; if (ans[i] === q[2]) r++; else w++; });
  const score = r*5 - w, max = qs.length*5;
  S.cuet = S.cuet || {}; const prev = S.cuet[set.id];
  S.cuet[set.id] = { best: Math.max(score, prev ? prev.best : -99), last: score, at: Date.now() };
  bumpStreak(); save(); sfx("finish");
  const pct = Math.max(0, Math.round(100*score/max));
  $("#view").innerHTML = `<div class="quiz"><div class="card res">
    ${emo(pct>=80?"wow":pct>=60?"trophy":pct>=35?"strong":"study","rese")}${ring(pct, score+"/"+max)}<h2 style="font-size:28px">CUET · ${set.name}</h2>
    <p class="mu" style="margin:8px 0 6px">${r} right (+${r*5}) · ${w} wrong (−${w}) · ${qs.length-r-w} left blank</p>
    <p class="mu" style="margin-bottom:20px">On a full 50-question paper, this pace is about <b style="color:var(--ink)">${Math.round(score/max*250)}/250</b>.</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn" data-go="cuet/${set.id}" data-ctnew>New set</button><button class="btn o" data-go="cuet">All CUET sets</button></div></div>
    <div class="sh"><h3>Review</h3></div>
    ${qs.map((q,i)=>{ const a = ans[i], ok = a === q[2]; return `<div class="card pad" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:10px"><b>${i+1}. ${esc(q[0])}</b><span class="sc ${a===undefined?"":ok?"hi":"lo"}" style="white-space:nowrap;align-self:flex-start">${a===undefined?"0":ok?"+5":"−1"}</span></div>
      <p style="margin-top:8px;font-size:15px">${a!==undefined&&!ok?`<span style="color:var(--bad)">Your answer: ${esc(q[1][a])}</span><br>`:""}<span style="color:var(--good)">Answer: ${esc(q[1][q[2]])}</span></p><p class="mu" style="font-size:14.5px;margin-top:4px">${esc(q[3])}${q[4]?` · <i>${esc(q[4])}</i>`:""}</p></div>`; }).join("")}
  </div>`;
  window.scrollTo(0, 0);
}
document.addEventListener("click", e => {
  if (!ct || ct.done) return;
  const a = e.target.closest("[data-cta]"); if (a){ ct.ans[ct.at] = +a.dataset.cta; drawCt(); return; }
  const q = e.target.closest("[data-ctq]"); if (q){ ct.at = +q.dataset.ctq; drawCt(); return; }
  if (e.target.closest("[data-ctclr]")){ delete ct.ans[ct.at]; drawCt(); return; }
  if (e.target.closest("[data-ctsub]")){
    const left = ct.qs.length - Object.keys(ct.ans).length;
    if (left && !e.target.closest("[data-ctsub]").dataset.sure){ const b = e.target.closest("[data-ctsub]"); b.dataset.sure = "1"; b.textContent = `${left} unanswered. Submit anyway?`; return; }
    submitCt();
  }
});
document.addEventListener("click", e => { if (e.target.closest("[data-ctnew]") && location.hash === "#cuet/" + (ct && ct.set.id)) setTimeout(route, 0); });

/* ---------- CAREERS ---------- */
function careers(){
  $("#view").innerHTML = art("s_grad", top("After 12th", "Commerce opens more doors than you think. Here's what each path takes.")) + `
  <div class="note" style="margin-bottom:18px"><b>Not sure yet?</b> That's normal. Shortlist two paths, check their entrance exams now, and pick your Class 12 subjects (especially Maths) to keep both open.</div>
  <div class="grid g2">${D.careers.map(c=>`<div class="card cr"><div class="hd">${tl(CARI[D.careers.indexOf(c)], CARC[D.careers.indexOf(c)])}<div><h3>${esc(c.name)}</h3><span class="bd">${esc(c.body)}</span></div></div>
    <dl><dt>Path</dt><dd>${esc(c.path)}</dd><dt>Entry</dt><dd>${esc(c.entry)}</dd><dt>Time</dt><dd>${esc(c.time)}</dd><dt>Good if</dt><dd>${esc(c.for)}</dd></dl>
    <a class="lk" style="align-self:flex-start;margin-top:6px" href="${c.link}" target="_blank" rel="noopener">Official site ↗</a></div>`).join("")}</div>
  <div class="card pad" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><b>Thinking about CA?</b><p class="mu">CA PrepX helps CA Foundation students with analysis, notes and practice.</p></div><a class="btn sm" href="https://www.caprepx.com" target="_blank" rel="noopener">Visit CA PrepX ↗</a></div>`;
}
})();
