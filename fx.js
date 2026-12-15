/* BoardprepX — 3D motion layer (tilt, parallax, scroll reveal, celebrations). Respects reduced-motion. */
(function(){
"use strict";
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
if (RM) return;

/* ---- 1. Hero parallax: picture tilts, floating pieces move at different depths ---- */
function heroParallax(){
  const stage = document.querySelector(".stage"); if (!stage || stage.dataset.fx) return; stage.dataset.fx = 1;
  const layers = [...stage.querySelectorAll(".hpic,.fl")];
  const depth = el => el.classList.contains("hpic") ? 8 : el.classList.contains("fl3") ? 34 : 18;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function loop(){
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    layers.forEach(el => {
      const d = depth(el);
      if (el.classList.contains("hpic")) el.style.transform = `perspective(1100px) rotateY(${cx*7}deg) rotateX(${-cy*6}deg)`;
      else el.style.translate = `${cx*d}px ${cy*d}px`;
    });
    raf = (Math.abs(tx-cx) + Math.abs(ty-cy) > .001) ? requestAnimationFrame(loop) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  if (FINE){
    window.addEventListener("mousemove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; kick(); }, { passive: true });
  } else {
    window.addEventListener("scroll", () => { ty = Math.min(.5, scrollY / 900); tx = 0; kick(); }, { passive: true });
  }
}

/* ---- 2. Card tilt + shine on hover (desktop only) ---- */
const TILT = ".pain,.step,.cchip,.qk,.ch,.cr,.fvis,.stat,.hcd";
function bindTilt(root){
  if (!FINE) return;
  root.querySelectorAll(TILT).forEach(el => {
    if (el.dataset.tilt) return; el.dataset.tilt = 1; el.classList.add("tilt");
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      const k = el.classList.contains("fvis") || el.classList.contains("hcd") ? 5 : 8;
      el.style.transform = `perspective(900px) rotateX(${-y*k}deg) rotateY(${x*k}deg) translateY(-3px)`;
      el.style.setProperty("--mx", (x+.5)*100 + "%"); el.style.setProperty("--my", (y+.5)*100 + "%");
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

/* ---- 3. Scroll reveal: sections rise in with a slight 3D swing ---- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" }) : null;
function bindReveal(root){
  if (!io) return;
  root.querySelectorAll(".ttl,.pain,.feat,.step,.cchip,.final,.qk,.ch,.cr,.wk,.stat,.hcd,.card.pad").forEach((el, i) => {
    if (el.dataset.rv) return; el.dataset.rv = 1;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * .9) return;            // already on screen: no animation
    el.classList.add("rv"); el.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(el);
  });
}

/* ---- 4. Count-up numbers ---- */
function countUp(el){
  if (el.dataset.cu) return; el.dataset.cu = 1;
  const m = el.textContent.match(/^(\d+)/); if (!m) return;
  const end = +m[1], rest = el.textContent.slice(m[1].length), t0 = performance.now(), dur = 900;
  if (end < 2) return;
  (function step(t){ const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = v + rest; if (p < 1) requestAnimationFrame(step); })(t0);
}
function bindCount(root){ root.querySelectorAll(".hcd .big, #lpDays").forEach(countUp); }

/* ---- 5. Celebration: 3D icons burst when a quiz or CUET set is finished ---- */
function burst(good){
  const icons = good ? ["trophy","flame","rocket","coins","target"] : ["bulb","book","pen"];
  const layer = document.createElement("div"); layer.className = "burst"; document.body.appendChild(layer);
  const n = good ? 22 : 10;
  for (let i = 0; i < n; i++){
    const im = document.createElement("img"); im.src = "/img/" + icons[i % icons.length] + ".webp"; im.alt = "";
    const ang = Math.random() * Math.PI * 2, dist = 160 + Math.random() * 260;
    im.style.setProperty("--x", Math.cos(ang) * dist + "px"); im.style.setProperty("--y", Math.sin(ang) * dist - 120 + "px");
    im.style.setProperty("--r", (Math.random() * 720 - 360) + "deg"); im.style.setProperty("--ry", (Math.random() * 360) + "deg");
    im.style.setProperty("--s", .5 + Math.random() * .7); im.style.animationDelay = Math.random() * 120 + "ms";
    layer.appendChild(im);
  }
  setTimeout(() => layer.remove(), 1900);
}

/* ---- 6. Correct-answer pop ---- */
function onPick(){
  const ok = document.querySelector(".qo.ok"), no = document.querySelector(".qo.no");
  if (ok) ok.classList.add("pop3"); if (no) no.classList.add("shake3");
}

/* ---- wire up: re-run on every view change ---- */
function run(){
  heroParallax(); bindTilt(document); bindReveal(document); bindCount(document);
  const res = document.querySelector(".res:not([data-fx])");
  if (res){ res.dataset.fx = 1; const hasTrophy = res.querySelector('img[src*="trophy"]'); let pct = parseInt((res.querySelector("h2")||{}).textContent);
    if (isNaN(pct)){ const t = (res.querySelector(".ring span")||{}).textContent || ""; const [a,b] = t.split("/").map(Number); pct = b ? 100*a/b : 0; }
    if (hasTrophy || pct >= 70) burst(true); }
  if (document.querySelector(".qo.ok:not(.pop3), .qo.no:not(.shake3)")) onPick();
}
const mo = new MutationObserver(() => { clearTimeout(run._t); run._t = setTimeout(run, 30); });
mo.observe(document.body, { childList: true, subtree: true });
if (document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
})();
