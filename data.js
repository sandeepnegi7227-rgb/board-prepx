// BoardprepX — study content for CBSE Commerce, Class 11 and 12.
// Each MCQ: [question, [options], index of correct option, one-line reason]
window.BP_DATA = {
  boardStart: "2027-02-16",
  subjects: {
    12: [
      { id: "acc", name: "Accountancy", code: "055", emoji: "📒", chapters: [
        { id: "pf", name: "Partnership: Basic Concepts", q: [
          ["In the absence of a partnership deed, interest on a partner's loan is allowed at:", ["6% p.a.", "9% p.a.", "12% p.a.", "No interest"], 0, "Section 13 of the Partnership Act allows 6% p.a. on partners' loans when the deed is silent."],
          ["When the deed is silent, profits are shared:", ["In capital ratio", "Equally", "In loan ratio", "As decided by the senior partner"], 1, "Without a deed, partners share profits and losses equally."],
          ["Interest on drawings made evenly in the middle of each month for a year is charged for:", ["12 months", "6 months", "6.5 months", "5.5 months"], 1, "Mid-month drawings average out to 6 months."],
          ["Under the fixed capital method, salary to a partner is credited to:", ["Capital Account", "Current Account", "P&L Account", "Salary Payable Account"], 1, "With fixed capitals, all adjustments go through the Current Account."],
          ["The maximum number of partners in a partnership firm (as per Companies Rules) is:", ["10", "20", "50", "100"], 2, "Rule 10 of the Companies (Misc.) Rules, 2014 caps it at 50."]
        ]},
        { id: "gw", name: "Goodwill: Nature and Valuation", q: [
          ["Goodwill is a/an:", ["Current asset", "Fictitious asset", "Intangible asset", "Liquid asset"], 2, "Goodwill cannot be seen or touched but has value, so it is intangible."],
          ["Average profit ₹60,000, normal profit ₹40,000. Goodwill at 3 years' purchase of super profit is:", ["₹1,20,000", "₹60,000", "₹1,80,000", "₹20,000"], 1, "Super profit = 20,000 × 3 = ₹60,000."],
          ["Under the capitalisation method, goodwill equals:", ["Capitalised value of average profit − Net assets", "Net assets − Capital employed", "Super profit × Years", "Average profit × Years"], 0, "Goodwill = (Avg profit × 100 / NRR) − Actual capital employed."],
          ["Which factor does NOT increase goodwill?", ["Good location", "Efficient management", "Heavy competition", "Quality products"], 2, "Competition reduces the firm's ability to earn super profits."]
        ]},
        { id: "cpsr", name: "Change in Profit-Sharing Ratio", q: [
          ["Sacrificing ratio =", ["New ratio − Old ratio", "Old ratio − New ratio", "Old ratio + New ratio", "New ratio ÷ Old ratio"], 1, "The partner who gives up share: Old − New."],
          ["On change in PSR, accumulated profits are credited to partners in:", ["New ratio", "Old ratio", "Sacrificing ratio", "Gaining ratio"], 1, "Past reserves belong to partners in the old ratio."],
          ["The gaining partner compensates the sacrificing partner for:", ["Revaluation loss", "Goodwill", "Capital", "Drawings"], 1, "Gaining partners pay for their share of goodwill."],
          ["A and B share 3:2, new ratio 1:1. A's sacrifice is:", ["1/10", "1/5", "1/2", "Nil"], 0, "3/5 − 1/2 = 1/10."]
        ]},
        { id: "adm", name: "Admission of a Partner", q: [
          ["Premium for goodwill brought by a new partner is shared by old partners in:", ["Old ratio", "New ratio", "Sacrificing ratio", "Equal ratio"], 2, "Old partners are compensated in the ratio they sacrifice."],
          ["Increase in value of assets on revaluation is credited to:", ["Revaluation Account", "Capital Account", "Realisation Account", "Goodwill Account"], 0, "A gain on revaluation is credited to Revaluation A/c."],
          ["Profit on revaluation is transferred to old partners in:", ["New ratio", "Old ratio", "Sacrificing ratio", "Capital ratio"], 1, "Revaluation relates to the period before admission."],
          ["Existing goodwill in the books at admission is written off among old partners in:", ["Old ratio", "New ratio", "Gaining ratio", "Equally"], 0, "It belongs to the old partners in their old ratio."]
        ]},
        { id: "ret", name: "Retirement and Death of a Partner", q: [
          ["Gaining ratio =", ["Old ratio − New ratio", "New ratio − Old ratio", "Old ratio × New ratio", "Capital ratio"], 1, "Continuing partners gain: New − Old."],
          ["On retirement, the retiring partner's share of goodwill is debited to:", ["Retiring partner's capital", "Continuing partners' capitals in gaining ratio", "Revaluation A/c", "Realisation A/c"], 1, "Partners who gain compensate the retiring partner."],
          ["Amount due to a deceased partner is transferred to:", ["Executor's Account", "Realisation Account", "Partner's Loan Account", "Cash Account"], 0, "It is payable to the legal representative through the Executor's A/c."],
          ["If a retiring partner's dues are not paid at once, the amount is transferred to his:", ["Current A/c", "Loan A/c", "Drawings A/c", "Executor's A/c"], 1, "Unpaid balance becomes a loan to the firm."]
        ]},
        { id: "dis", name: "Dissolution of a Partnership Firm", q: [
          ["On dissolution, assets are transferred to Realisation A/c at:", ["Market value", "Book value", "Realisable value", "Replacement value"], 1, "Assets go to Realisation A/c at book values."],
          ["Realisation expenses paid by the firm are debited to:", ["Partner's Capital", "Realisation A/c", "Cash A/c", "P&L A/c"], 1, "Firm's own expenses of realisation go to Realisation A/c."],
          ["A partner's loan to the firm is settled:", ["Before outside liabilities", "After outside liabilities but before capitals", "After capitals", "Never"], 1, "Section 48: outside creditors first, then partners' loans."],
          ["Profit on realisation is shared among partners in:", ["Capital ratio", "Profit-sharing ratio", "Equal ratio", "Sacrificing ratio"], 1, "Realisation profit or loss follows the PSR."]
        ]},
        { id: "shc", name: "Accounting for Share Capital", q: [
          ["Securities Premium can be used for:", ["Paying dividend", "Writing off preliminary expenses", "Buying fixed assets", "Paying salaries"], 1, "Section 52 allows it for writing off preliminary expenses, among others."],
          ["Shares forfeited: amount credited to Share Forfeiture A/c is:", ["Total called-up amount", "Amount already received", "Amount not received", "Face value"], 1, "Only the money actually received is forfeited."],
          ["Maximum discount on reissue of forfeited shares is:", ["10% of face value", "Amount forfeited on those shares", "Any amount", "Nil"], 1, "Discount on reissue cannot exceed the amount forfeited."],
          ["Calls-in-arrears are shown in the balance sheet:", ["Added to share capital", "Deducted from called-up capital", "As a current asset", "As a reserve"], 1, "They are deducted from subscribed capital in the notes."]
        ]},
        { id: "deb", name: "Issue of Debentures", q: [
          ["Debenture holders are:", ["Owners", "Creditors", "Members", "Partners"], 1, "Debentures are borrowed funds, so holders are creditors."],
          ["Loss on issue of debentures is written off from:", ["Capital Reserve", "Securities Premium, then Statement of P&L", "General Reserve only", "Share Capital"], 1, "First from Securities Premium, the balance from P&L."],
          ["Debentures issued as collateral security, if not recorded, are shown:", ["As a note below the loan", "As current liability", "As asset", "Not shown"], 0, "A note is given under the related loan."],
          ["Interest on debentures is a:", ["Appropriation of profit", "Charge against profit", "Capital loss", "Capital profit"], 1, "It must be paid whether or not there is a profit."]
        ]},
        { id: "fs", name: "Financial Statements of a Company", q: [
          ["As per Schedule III, 'Calls-in-advance' is shown under:", ["Share capital", "Other current liabilities", "Reserves and surplus", "Long-term borrowings"], 1, "Calls-in-advance plus interest go to other current liabilities."],
          ["Goodwill is shown under:", ["Tangible assets", "Intangible assets", "Investments", "Current assets"], 1, "It is a non-current intangible asset."],
          ["Loose tools are shown under:", ["Inventories", "Property, plant and equipment", "Other current assets", "Intangible assets"], 0, "Schedule III lists loose tools under inventories."],
          ["Bank overdraft is shown as:", ["Short-term borrowings", "Long-term borrowings", "Trade payables", "Other current liabilities"], 0, "Overdrafts are repayable on demand, so short-term borrowings."]
        ]},
        { id: "tools", name: "Tools of Financial Analysis", q: [
          ["In a common-size income statement, items are shown as % of:", ["Total assets", "Revenue from operations", "Net profit", "Equity"], 1, "Revenue from operations is taken as 100."],
          ["Comparative statements are an example of:", ["Vertical analysis", "Horizontal analysis", "Ratio analysis", "Cash flow analysis"], 1, "They compare figures across years."],
          ["A limitation of financial analysis is that it:", ["Ignores price-level changes", "Uses only cash", "Is always future-based", "Needs no data"], 0, "Historical figures are not adjusted for inflation."]
        ]},
        { id: "ratio", name: "Accounting Ratios", q: [
          ["Ideal current ratio is generally:", ["1:1", "2:1", "1:2", "3:1"], 1, "2:1 is treated as satisfactory."],
          ["Quick assets exclude:", ["Trade receivables", "Inventory and prepaid expenses", "Cash", "Marketable securities"], 1, "Inventory and prepaid expenses are not quickly convertible."],
          ["Debt-equity ratio is a:", ["Liquidity ratio", "Solvency ratio", "Activity ratio", "Profitability ratio"], 1, "It measures long-term solvency."],
          ["Inventory turnover ratio =", ["Revenue ÷ Inventory", "Cost of revenue from operations ÷ Average inventory", "Average inventory ÷ COGS", "Gross profit ÷ Inventory"], 1, "It uses cost of revenue and average inventory."],
          ["Current ratio 2:1. Paying a creditor in cash will:", ["Increase it", "Decrease it", "Not change it", "Make it 1:1"], 0, "Equal fall in both when ratio > 1 pushes it up."]
        ]},
        { id: "cfs", name: "Cash Flow Statement", q: [
          ["Purchase of machinery is a/an:", ["Operating activity", "Investing activity", "Financing activity", "Non-cash activity"], 1, "Buying long-term assets is investing."],
          ["Interest paid by a non-financial company is:", ["Operating", "Investing", "Financing", "Not shown"], 2, "It is a cost of borrowing, so financing."],
          ["Dividend received by a non-financial company is:", ["Operating", "Investing", "Financing", "Ignored"], 1, "It is a return on investments."],
          ["Depreciation is added back to net profit because it is a:", ["Cash expense", "Non-cash expense", "Financing item", "Investing item"], 1, "No cash leaves the business for depreciation."],
          ["Increase in trade payables during the year is:", ["Deducted", "Added", "Ignored", "Shown under investing"], 1, "More credit means less cash paid out."]
        ]}
      ]},
      { id: "bst", name: "Business Studies", code: "054", emoji: "💼", chapters: [
        { id: "nm", name: "Nature and Significance of Management", q: [
          ["Management is said to be 'pervasive' because it:", ["Is goal-oriented", "Is needed in all organisations", "Is a continuous process", "Is intangible"], 1, "Every kind of organisation needs management."],
          ["Coordination is called the essence of management because it:", ["Is a separate function", "Runs through all functions", "Is done only by top level", "Is optional"], 1, "It integrates every function at every level."],
          ["Which is NOT a function of top management?", ["Framing policies", "Overall goals", "Supervising workers daily", "Responsibility for welfare and survival"], 2, "Daily supervision is the job of the operational level."],
          ["Efficiency in management means:", ["Doing the right task", "Completing work on time", "Doing work with minimum cost", "Achieving targets"], 2, "Efficiency is about cost; effectiveness is about results."]
        ]},
        { id: "pom", name: "Principles of Management", q: [
          ["'Scalar chain' is a principle given by:", ["Taylor", "Fayol", "Drucker", "Maslow"], 1, "It is one of Fayol's 14 principles."],
          ["The 'functional foremanship' technique was given by:", ["Fayol", "Taylor", "Weber", "Mayo"], 1, "Taylor separated planning and doing with 8 foremen."],
          ["'One head, one plan' refers to:", ["Unity of command", "Unity of direction", "Order", "Equity"], 1, "Unity of direction: one plan for a group of activities."],
          ["'Gang plank' helps:", ["Faster communication between same-level employees", "Discipline", "Remuneration", "Order"], 0, "It allows direct contact at the same level in emergencies."]
        ]},
        { id: "be", name: "Business Environment", q: [
          ["Rise in health awareness is part of the:", ["Economic", "Social", "Legal", "Technological"], 1, "It is a social trend."],
          ["Demonetisation (2016) mainly aimed to:", ["Raise imports", "Curb black money and push digital payments", "Lower tax rates", "Increase cash use"], 1, "It targeted black money and encouraged digital transactions."],
          ["'Liberalisation' means:", ["Selling PSUs", "Removing unnecessary controls and restrictions", "Opening to foreign trade only", "Raising taxes"], 1, "It frees business from excess licensing and controls."],
          ["The business environment is:", ["Static", "Dynamic", "Fully controllable", "Same for all firms"], 1, "It keeps changing."]
        ]},
        { id: "plan", name: "Planning", q: [
          ["A plan made for a one-time event is a:", ["Policy", "Rule", "Programme", "Single-use plan"], 3, "Single-use plans are made for one occasion."],
          ["The first step in the planning process is:", ["Developing premises", "Setting objectives", "Identifying alternatives", "Implementation"], 1, "Planning starts with objectives."],
          ["'No smoking in the factory' is a:", ["Policy", "Procedure", "Rule", "Method"], 2, "A rule allows no discretion."],
          ["Planning is said to be 'futuristic' because it:", ["Looks at the past", "Looks ahead", "Is rigid", "Is costly"], 1, "Planning is forward-looking."]
        ]},
        { id: "org", name: "Organising", q: [
          ["Grouping of activities on the basis of products is:", ["Functional structure", "Divisional structure", "Formal organisation", "Informal organisation"], 1, "Divisional structure groups by product or territory."],
          ["Which cannot be delegated?", ["Authority", "Responsibility", "Accountability", "Work"], 2, "Accountability stays with the superior."],
          ["Informal organisation arises from:", ["Rules", "Social interaction", "Charts", "Policies"], 1, "It grows from personal relationships."],
          ["Decentralisation means:", ["Concentration of authority at top", "Systematic dispersal of authority to lower levels", "Delegation to one person", "No authority"], 1, "Authority is spread down the levels."]
        ]},
        { id: "stf", name: "Staffing", q: [
          ["Which is an internal source of recruitment?", ["Campus recruitment", "Transfer", "Advertisement", "Placement agencies"], 1, "Transfer fills a post from within."],
          ["Training on the actual job is called:", ["Vestibule training", "On-the-job training", "Classroom training", "Induction"], 1, "Learning by doing at the workplace."],
          ["Vestibule training is used when:", ["Jobs need costly equipment", "Workers are senior", "No training is needed", "Hiring is internal"], 0, "Practice on dummy equipment avoids costly mistakes."],
          ["The first step of staffing is:", ["Recruitment", "Estimating manpower requirement", "Selection", "Training"], 1, "Workforce planning comes first."]
        ]},
        { id: "dir", name: "Directing", q: [
          ["Maslow's highest need is:", ["Esteem", "Safety", "Self-actualisation", "Social"], 2, "Self-actualisation sits at the top of the hierarchy."],
          ["Grapevine is an example of:", ["Formal communication", "Informal communication", "Written communication", "Downward communication"], 1, "It spreads through informal channels."],
          ["Profit-sharing is a:", ["Non-financial incentive", "Financial incentive", "Leadership style", "Barrier"], 1, "It involves money."],
          ["A leader who takes decisions alone uses which style?", ["Democratic", "Autocratic", "Free-rein", "Participative"], 1, "Autocratic leaders centralise decisions."]
        ]},
        { id: "ctl", name: "Controlling", q: [
          ["Controlling is:", ["Backward-looking only", "Forward-looking only", "Both backward and forward-looking", "Neither"], 2, "It checks past performance and improves future plans."],
          ["'Management by exception' means focusing on:", ["Every deviation", "Only significant deviations", "No deviation", "Planning only"], 1, "Only important deviations go to management."],
          ["The first step of controlling is:", ["Measuring performance", "Setting standards", "Corrective action", "Comparing"], 1, "Standards come first."]
        ]},
        { id: "fm", name: "Financial Management", q: [
          ["The primary objective of financial management is:", ["Profit maximisation", "Wealth maximisation", "Sales maximisation", "Cost minimisation"], 1, "Maximising shareholders' wealth is the main goal."],
          ["Using more debt to raise return on equity is called:", ["Financial leverage (trading on equity)", "Operating leverage", "Diversification", "Dividend policy"], 0, "Trading on equity works when return > cost of debt."],
          ["Which decision concerns long-term asset choice?", ["Financing", "Investment (capital budgeting)", "Dividend", "Working capital"], 1, "Capital budgeting is the long-term investment decision."],
          ["Higher operating cycle means:", ["Lower working capital need", "Higher working capital need", "No effect", "Lower stock"], 1, "Longer cycles tie up more money."]
        ]},
        { id: "fmk", name: "Financial Markets", q: [
          ["SEBI was given statutory status in:", ["1988", "1992", "1995", "2000"], 1, "SEBI got statutory powers under the SEBI Act, 1992."],
          ["Treasury bills are issued by:", ["Commercial banks", "RBI on behalf of the Government of India", "Companies", "SEBI"], 1, "RBI issues them for the Government."],
          ["Commercial paper is a:", ["Long-term secured note", "Short-term unsecured promissory note", "Share", "Debenture"], 1, "CPs are short-term and unsecured."],
          ["Which is a money market instrument?", ["Equity shares", "Certificate of deposit", "Debentures", "Bonds of 10 years"], 1, "CDs are short-term."]
        ]},
        { id: "mkt", name: "Marketing", q: [
          ["The 4 Ps of the marketing mix are Product, Price, Place and:", ["People", "Promotion", "Process", "Packaging"], 1, "Promotion completes the 4 Ps."],
          ["Which concept focuses on customer satisfaction?", ["Production", "Product", "Selling", "Marketing"], 3, "The marketing concept starts from customer needs."],
          ["Labelling helps in:", ["Describing the product and its contents", "Reducing price", "Personal selling", "Branding only"], 0, "It gives information about the product."],
          ["Free samples are a tool of:", ["Advertising", "Sales promotion", "Personal selling", "Public relations"], 1, "Short-term incentives are sales promotion."]
        ]},
        { id: "cp", name: "Consumer Protection", q: [
          ["The Consumer Protection Act in force now is of:", ["1986", "2002", "2019", "2023"], 2, "The Consumer Protection Act, 2019 replaced the 1986 Act."],
          ["The District Commission hears complaints where consideration paid is up to:", ["₹50 lakh", "₹1 crore", "₹10 crore", "₹2 crore"], 0, "Pecuniary limits revised in 2021: up to ₹50 lakh."],
          ["'ISI' mark is given for:", ["Electrical and industrial products", "Agricultural products", "Gold jewellery", "Food only"], 0, "ISI by BIS covers industrial products; Agmark for farm produce."],
          ["Right to choose means a consumer can:", ["Get any product free", "Choose from a variety at competitive prices", "Return any product", "Get compensation"], 1, "It is about variety and fair prices."]
        ]}
      ]},
      { id: "eco", name: "Economics", code: "030", emoji: "📈", chapters: [
        { id: "ni", name: "National Income and Related Aggregates", q: [
          ["GDP at market price − Net indirect taxes =", ["GDP at factor cost", "NNP at market price", "GNP", "NDP"], 0, "Removing net indirect taxes gives factor cost."],
          ["Which is a stock concept?", ["Income", "Wealth", "Consumption", "Investment"], 1, "Wealth is measured at a point in time."],
          ["Transfer payments are:", ["Included in national income", "Excluded from national income", "Part of GDP", "Factor payments"], 1, "Nothing is produced in return."],
          ["NNP at factor cost is also called:", ["Domestic income", "National income", "Personal income", "Disposable income"], 1, "NNPFC = National income."],
          ["Purchase of a second-hand car is:", ["Included in GDP", "Excluded from GDP", "Part of investment", "Final consumption"], 1, "It was counted when first produced; only the brokerage counts."]
        ]},
        { id: "mb", name: "Money and Banking", q: [
          ["Repo rate is the rate at which:", ["Banks lend to the public", "RBI lends to commercial banks", "Banks borrow from the public", "Government borrows"], 1, "It is RBI's lending rate to banks."],
          ["Money multiplier =", ["1 ÷ LRR", "LRR × deposits", "1 − LRR", "Deposits ÷ loans"], 0, "With LRR 20%, multiplier = 5."],
          ["To control inflation, RBI would:", ["Lower repo rate", "Raise CRR", "Buy securities", "Lower bank rate"], 1, "A higher CRR reduces banks' lending power."],
          ["Which is a function of money as a medium of exchange?", ["Store of value", "Removes double coincidence of wants", "Standard of deferred payment", "Unit of account"], 1, "It solves the barter problem."]
        ]},
        { id: "die", name: "Determination of Income and Employment", q: [
          ["MPC + MPS =", ["0", "1", "Greater than 1", "Depends on income"], 1, "Each extra rupee is either consumed or saved."],
          ["Investment multiplier k =", ["1 ÷ MPC", "1 ÷ MPS", "MPC ÷ MPS", "1 − MPC"], 1, "k = 1 / (1 − MPC) = 1 / MPS."],
          ["If MPC = 0.8, multiplier is:", ["4", "5", "8", "2"], 1, "1 / 0.2 = 5."],
          ["Excess demand leads to:", ["Deflationary gap", "Inflationary gap", "Full employment only", "Unemployment"], 1, "AD above full-employment output creates an inflationary gap."]
        ]},
        { id: "gb", name: "Government Budget and the Economy", q: [
          ["Fiscal deficit =", ["Total expenditure − Total receipts excluding borrowings", "Revenue expenditure − Revenue receipts", "Fiscal deficit − Interest", "Total receipts − Total expenditure"], 0, "It shows the government's borrowing need."],
          ["Primary deficit =", ["Fiscal deficit − Interest payments", "Revenue deficit − Interest", "Fiscal deficit + Interest", "Capital deficit"], 0, "It removes interest on past loans."],
          ["Income tax is a:", ["Direct tax", "Indirect tax", "Capital receipt", "Non-tax receipt"], 0, "Its burden cannot be shifted."],
          ["Recovery of loans is a:", ["Revenue receipt", "Capital receipt", "Tax receipt", "Revenue expenditure"], 1, "It reduces assets of the government."]
        ]},
        { id: "bop", name: "Open Economy: Balance of Payments and Exchange Rate", q: [
          ["Export of services is recorded in the:", ["Capital account", "Current account", "Official reserves", "Errors and omissions"], 1, "Services are invisible trade in the current account."],
          ["Depreciation of the rupee makes exports:", ["Costlier", "Cheaper for foreigners", "Unaffected", "Banned"], 1, "Foreigners get more rupees per dollar."],
          ["FDI is recorded in the:", ["Current account", "Capital account", "Trade account", "Services account"], 1, "It is a capital flow."],
          ["Under a flexible exchange rate, the rate is set by:", ["RBI", "Government", "Demand and supply of foreign exchange", "IMF"], 2, "Market forces decide it."]
        ]},
        { id: "ied1", name: "Indian Economy 1950–1990", q: [
          ["The Planning Commission was set up in:", ["1947", "1950", "1951", "1956"], 1, "It was set up in March 1950."],
          ["The Green Revolution mainly benefited:", ["Rice and pulses", "Wheat and rice", "Cotton", "Tea"], 1, "HYV seeds first lifted wheat, then rice."],
          ["Import substitution aimed to:", ["Increase imports", "Produce at home what was imported", "Cut exports", "Remove tariffs"], 1, "It protected domestic industry."]
        ]},
        { id: "ied2", name: "Liberalisation, Privatisation and Globalisation", q: [
          ["New Economic Policy was introduced in:", ["1985", "1991", "1995", "2000"], 1, "LPG reforms started in July 1991."],
          ["Disinvestment means:", ["Selling part of government equity in PSUs", "Investing in PSUs", "Nationalisation", "Raising taxes"], 0, "Government sells its stake."],
          ["Outsourcing is a feature of:", ["Liberalisation", "Globalisation", "Privatisation", "Demonetisation"], 1, "Global firms buy services from other countries."]
        ]},
        { id: "hcf", name: "Human Capital Formation", q: [
          ["Expenditure on education is a source of:", ["Physical capital", "Human capital", "Financial capital", "Land"], 1, "It raises skills and productivity."],
          ["Human capital differs from physical capital as it is:", ["Separable from its owner", "Not separable from its owner", "Tangible", "Sold in market"], 1, "Skills stay with the person."]
        ]},
        { id: "rd", name: "Rural Development", q: [
          ["NABARD was set up in:", ["1969", "1982", "1991", "2000"], 1, "NABARD was set up in 1982."],
          ["Self-Help Groups mainly provide:", ["Microcredit", "Large industrial loans", "Insurance only", "Foreign exchange"], 0, "SHGs pool savings and give small loans."],
          ["Organic farming avoids:", ["Manure", "Chemical fertilisers and pesticides", "Crop rotation", "Irrigation"], 1, "It uses natural inputs."]
        ]},
        { id: "emp", name: "Employment and Environment", q: [
          ["Disguised unemployment is common in:", ["Industry", "Agriculture", "IT sector", "Banking"], 1, "More people work on farms than needed."],
          ["Sustainable development means meeting present needs:", ["At any cost", "Without compromising future generations", "Only for the rich", "By using all resources now"], 1, "This is the Brundtland definition."],
          ["Which is a renewable resource?", ["Coal", "Petroleum", "Solar energy", "Natural gas"], 2, "Sunlight is not used up."]
        ]},
        { id: "cmp", name: "India, China and Pakistan Compared", q: [
          ["China introduced economic reforms in:", ["1978", "1991", "1988", "1949"], 0, "China's reforms began in 1978."],
          ["The 'Great Leap Forward' was launched in:", ["China", "Pakistan", "India", "Japan"], 0, "It began in China in 1958."],
          ["One-child policy was a feature of:", ["India", "China", "Pakistan", "Nepal"], 1, "China introduced it in 1979."]
        ]}
      ]}
    ],
    11: [
      { id: "acc", name: "Accountancy", code: "055", emoji: "📒", chapters: [
        { id: "intro", name: "Introduction to Accounting", q: [
          ["The last step of the accounting process is:", ["Recording", "Classifying", "Summarising", "Communicating results"], 3, "Information is finally shared with users."],
          ["Who is an internal user of accounting information?", ["Creditors", "Owners", "Government", "Investors"], 1, "Owners and managers are internal users."],
          ["Book-keeping is mainly about:", ["Recording transactions", "Analysing", "Interpreting", "Auditing"], 0, "Book-keeping is the recording stage."]
        ]},
        { id: "tb", name: "Theory Base of Accounting", q: [
          ["Stock is valued at cost or market price, whichever is lower, due to:", ["Consistency", "Prudence (conservatism)", "Going concern", "Matching"], 1, "Anticipate no profit, provide for all losses."],
          ["The business entity concept treats owner and business as:", ["One", "Separate", "Partners", "Creditors"], 1, "Owner's capital is a liability of the business."],
          ["Accounting standards in India for companies are notified as:", ["Ind AS and AS", "GAAP only", "IFRS only", "SEBI rules"], 0, "Ind AS / AS are notified by the Central Government."]
        ]},
        { id: "rec", name: "Recording of Transactions", q: [
          ["Accounting equation:", ["Assets = Liabilities − Capital", "Assets = Liabilities + Capital", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"], 1, "A = L + C."],
          ["Rule for a real account:", ["Debit the receiver, credit the giver", "Debit what comes in, credit what goes out", "Debit expenses, credit incomes", "Debit giver"], 1, "Real accounts follow 'what comes in / goes out'."],
          ["Goods withdrawn by owner for personal use: debit", ["Purchases A/c", "Drawings A/c", "Sales A/c", "Capital A/c"], 1, "Dr Drawings, Cr Purchases."],
          ["Started business with cash ₹50,000. Credit:", ["Cash A/c", "Capital A/c", "Bank A/c", "Sales A/c"], 1, "Capital is credited, cash debited."]
        ]},
        { id: "spb", name: "Special Purpose Books", q: [
          ["Credit purchases of goods are recorded in:", ["Purchases Book", "Cash Book", "Sales Book", "Journal proper"], 0, "Purchases Book records credit purchases of goods only."],
          ["A contra entry appears in:", ["Single-column cash book", "Double-column cash book", "Sales book", "Ledger only"], 1, "It affects both cash and bank columns."],
          ["Trade discount is:", ["Recorded in books", "Not recorded in books", "Credited to P&L", "Debited to P&L"], 1, "Only the net amount is recorded."]
        ]},
        { id: "brs", name: "Bank Reconciliation Statement", q: [
          ["A BRS is prepared by:", ["The bank", "The account holder", "Auditor", "RBI"], 1, "The business prepares it."],
          ["Cheques issued but not presented cause the passbook balance to be:", ["Lower", "Higher", "Same", "Nil"], 1, "Bank hasn't paid them yet."],
          ["Debit balance as per cash book means:", ["Overdraft", "Favourable balance", "Error", "Loss"], 1, "Money is with the bank."]
        ]},
        { id: "trial", name: "Ledger and Trial Balance", q: [
          ["A trial balance is a:", ["Account", "Statement", "Book", "Ledger"], 1, "It is a list of ledger balances."],
          ["An error of omission of a transaction:", ["Affects trial balance", "Does not affect trial balance", "Makes debit higher", "Makes credit higher"], 1, "Both sides are missing equally."],
          ["Which account has a credit balance?", ["Drawings", "Capital", "Purchases", "Cash"], 1, "Capital is a liability to the business."]
        ]},
        { id: "dep", name: "Depreciation, Provisions and Reserves", q: [
          ["Under the straight-line method, depreciation each year is:", ["Decreasing", "Constant", "Increasing", "Zero"], 1, "It is a fixed amount on original cost."],
          ["Provision for doubtful debts is created out of:", ["Capital", "Profits (charge)", "Reserves", "Sales"], 1, "It is a charge against profit."],
          ["Depreciation is charged on:", ["Land", "Fixed assets other than land", "Current assets", "Goodwill only"], 1, "Land generally does not depreciate."]
        ]},
        { id: "fsa", name: "Financial Statements", q: [
          ["Carriage inwards is shown in:", ["Trading A/c", "P&L A/c", "Balance Sheet", "Not shown"], 0, "It is a direct expense."],
          ["Outstanding salary is shown in the balance sheet as a:", ["Current asset", "Current liability", "Fixed asset", "Capital"], 1, "It is owed by the business."],
          ["Gross profit =", ["Sales − Cost of goods sold", "Sales − All expenses", "Net profit + Tax", "Capital − Drawings"], 0, "Trading account finds gross profit."]
        ]}
      ]},
      { id: "bst", name: "Business Studies", code: "054", emoji: "💼", chapters: [
        { id: "nb", name: "Nature and Purpose of Business", q: [
          ["Which is an economic activity?", ["Mother cooking at home", "Teacher teaching in a school", "Playing cricket for fun", "Praying"], 1, "It is done to earn a living."],
          ["Business risk arises due to:", ["Uncertainties", "Certainties", "Profits", "Government"], 0, "Future events are uncertain."]
        ]},
        { id: "fbo", name: "Forms of Business Organisation", q: [
          ["Liability of a sole proprietor is:", ["Limited", "Unlimited", "Nil", "Shared"], 1, "Personal assets can be used to pay debts."],
          ["Minimum members in a private company:", ["1", "2", "7", "3"], 1, "A private company needs at least 2 (OPC excepted)."],
          ["A Hindu Undivided Family business is managed by the:", ["Karta", "Partner", "Director", "Proprietor"], 0, "The Karta manages it."]
        ]},
        { id: "ppg", name: "Public, Private and Global Enterprises", q: [
          ["A government company has at least what % of paid-up capital held by government?", ["26%", "51%", "75%", "100%"], 1, "Government holds at least 51%."],
          ["Indian Railways is an example of a:", ["Departmental undertaking", "Statutory corporation", "Government company", "Private company"], 0, "It is run as a government department."]
        ]},
        { id: "bs", name: "Business Services", q: [
          ["Which is a feature of services?", ["Tangibility", "Inseparability", "Storable", "Standard"], 1, "Production and consumption happen together."],
          ["Insurance works on the principle of:", ["Utmost good faith", "Caveat emptor", "Profit", "Gamble"], 0, "Both parties must disclose all facts."]
        ]},
        { id: "fin", name: "Sources of Business Finance", q: [
          ["Equity shareholders are the:", ["Creditors", "Owners", "Lenders", "Debtors"], 1, "They own the company."],
          ["Trade credit is a source of:", ["Long-term finance", "Short-term finance", "Owners' funds", "Equity"], 1, "Suppliers allow payment later."]
        ]},
        { id: "sbe", name: "Small Business and Entrepreneurship", q: [
          ["MSME classification is now based on:", ["Investment only", "Investment and turnover", "Employees only", "Profit"], 1, "Since 2020, both investment and turnover are used."],
          ["Udyam Registration is for:", ["Large companies", "MSMEs", "Banks", "NGOs"], 1, "It is the MSME registration portal."]
        ]},
        { id: "ib", name: "Internal Trade and International Business", q: [
          ["GST was introduced in India on:", ["1 April 2016", "1 July 2017", "1 Jan 2018", "1 April 2017"], 1, "GST came into force on 1 July 2017."],
          ["Export of goods requires an Importer Exporter Code (IEC) from:", ["RBI", "DGFT", "SEBI", "Customs"], 1, "The IEC is issued by DGFT."]
        ]}
      ]},
      { id: "eco", name: "Economics", code: "030", emoji: "📈", chapters: [
        { id: "col", name: "Collection and Organisation of Data", q: [
          ["Data collected for the first time is:", ["Primary data", "Secondary data", "Raw only", "Census"], 0, "Original data is primary."],
          ["Census method studies:", ["A sample", "Every unit of the population", "Only big units", "Random items"], 1, "All units are covered."],
          ["Class 10–20: the class mark is:", ["10", "15", "20", "30"], 1, "(10 + 20) / 2 = 15."]
        ]},
        { id: "ct", name: "Measures of Central Tendency", q: [
          ["Mode is the value that:", ["Is in the middle", "Occurs most often", "Is the average", "Is the highest"], 1, "Mode = most frequent value."],
          ["Median of 3, 5, 7, 9, 11 is:", ["5", "7", "9", "35"], 1, "Middle value of an ordered odd series."],
          ["Mode = 3 Median − 2 Mean is a:", ["Exact formula", "Empirical relationship", "Definition", "Rule of median"], 1, "It holds for moderately skewed data."]
        ]},
        { id: "cor", name: "Correlation and Index Numbers", q: [
          ["Correlation coefficient lies between:", ["0 and 1", "−1 and +1", "−∞ and +∞", "1 and 100"], 1, "r ranges from −1 to +1."],
          ["Consumer Price Index measures change in:", ["Wholesale prices", "Retail prices of a basket for consumers", "Share prices", "Wages"], 1, "CPI tracks retail cost of living."]
        ]},
        { id: "cd", name: "Consumer Equilibrium and Demand", q: [
          ["A movement along the demand curve is caused by a change in:", ["Income", "Own price", "Tastes", "Price of related goods"], 1, "Only own price moves you along the curve."],
          ["For an inferior good, a rise in income:", ["Raises demand", "Lowers demand", "No change", "Makes demand infinite"], 1, "Consumers shift to better goods."],
          ["When MU is zero, total utility is:", ["Zero", "Maximum", "Minimum", "Negative"], 1, "TU peaks when MU = 0."],
          ["Elasticity of demand for necessities is generally:", ["Highly elastic", "Inelastic", "Perfectly elastic", "Unitary"], 1, "We buy them whatever the price."]
        ]},
        { id: "ps", name: "Producer Behaviour and Supply", q: [
          ["When MP is negative, TP is:", ["Rising", "Falling", "Constant", "Maximum"], 1, "An extra worker reduces output."],
          ["Fixed cost in the short run:", ["Changes with output", "Stays constant", "Is zero", "Equals TC"], 1, "It doesn't depend on output."],
          ["Producer's equilibrium (MR–MC approach) needs MR = MC and:", ["MC rising after the point", "MC falling", "TR = TC", "AR = AC"], 0, "MC must cut MR from below."]
        ]},
        { id: "mkt", name: "Perfect Competition and Price Determination", q: [
          ["A firm under perfect competition is a:", ["Price maker", "Price taker", "Monopolist", "Cartel"], 1, "Price is set by the industry."],
          ["Price ceiling is fixed:", ["Above equilibrium", "Below equilibrium", "At equilibrium", "At zero"], 1, "It is a maximum price to protect buyers."],
          ["Increase in demand with supply unchanged leads to:", ["Lower price", "Higher price and quantity", "Lower quantity", "No change"], 1, "Demand curve shifts right."]
        ]}
      ]}
    ]
  },



  // CUET-UG practice (General Test + English); domain sets are drawn from the Class 12 bank
  cuet: {
    gt: [
      ["If 20% of x is 50, then x is:", ["200", "250", "300", "150"], 1, "x = 50 × 100 ÷ 20 = 250."],
      ["A shopkeeper marks goods 25% above cost and gives a 10% discount. Profit is:", ["10%", "12.5%", "15%", "11.25%"], 1, "1.25 × 0.90 = 1.125, so 12.5% profit."],
      ["Ages of A and B are in the ratio 3:4 and add up to 56. B's age is:", ["24", "28", "32", "36"], 2, "56 × 4 ÷ 7 = 32."],
      ["Next number: 2, 6, 12, 20, 30, ?", ["40", "42", "44", "56"], 1, "Differences 4, 6, 8, 10, 12, so 30 + 12 = 42."],
      ["Simple interest on ₹5,000 at 8% a year for 3 years is:", ["₹1,000", "₹1,200", "₹1,260", "₹1,500"], 1, "5,000 × 8 × 3 ÷ 100 = ₹1,200."],
      ["A 150 m train at 54 km/h passes a pole in:", ["8 s", "10 s", "12 s", "15 s"], 1, "54 km/h = 15 m/s; 150 ÷ 15 = 10 s."],
      ["If CAT is written as DBU, DOG is written as:", ["EPH", "CNF", "EOH", "DPH"], 0, "Each letter moves one step forward."],
      ["Pointing to a man, Riya says: \"He is the son of my grandfather's only son.\" The man is Riya's:", ["Cousin", "Brother", "Uncle", "Father"], 1, "Grandfather's only son is Riya's father; his son is her brother."],
      ["The average of the first 10 natural numbers is:", ["5", "5.5", "6", "10"], 1, "Sum 55 ÷ 10 = 5.5."],
      ["A finishes a job in 10 days, B in 15 days. Together they take:", ["5 days", "6 days", "8 days", "12.5 days"], 1, "1/10 + 1/15 = 1/6, so 6 days."],
      ["Odd one out:", ["144", "169", "196", "200"], 3, "The others are perfect squares."],
      ["If today is Monday, what day is it after 61 days?", ["Friday", "Saturday", "Sunday", "Thursday"], 1, "61 = 8 weeks + 5 days; Monday + 5 = Saturday."]
    ],
    eng: [
      ["Synonym of 'Meticulous':", ["Careless", "Careful", "Quick", "Loud"], 1, "Meticulous means very careful about detail."],
      ["Antonym of 'Scarce':", ["Rare", "Abundant", "Limited", "Thin"], 1, "Scarce means in short supply; abundant is the opposite."],
      ["Choose the correct verb: 'Neither of the boys ___ present.'", ["were", "are", "was", "have been"], 2, "'Neither of' takes a singular verb."],
      ["One word for 'a person who speaks many languages':", ["Linguist", "Polyglot", "Bilingual", "Orator"], 1, "A polyglot knows and uses several languages."],
      ["'To burn the midnight oil' means to:", ["Waste money", "Work or study late at night", "Start a fire", "Get angry"], 1, "It means staying up late to work."],
      ["Correct spelling:", ["Accomodation", "Acommodation", "Accommodation", "Accommadation"], 2, "Double c and double m."],
      ["Fill in: 'She is good ___ mathematics.'", ["in", "at", "on", "with"], 1, "We say 'good at' a subject."],
      ["Passive voice of 'They are building a bridge':", ["A bridge was built by them.", "A bridge is being built by them.", "A bridge has been built by them.", "A bridge is built by them."], 1, "Present continuous passive: is being + past participle."],
      ["Synonym of 'Candid':", ["Frank", "Secretive", "Sweet", "Shy"], 0, "Candid means open and honest."],
      ["Antonym of 'Transparent':", ["Clear", "Opaque", "Bright", "Visible"], 1, "Opaque means you cannot see through it."]
    ]
  },

  // Free YouTube lectures, played inside the site. courses = full-course playlists; videos = chapter one-shots.
  lectures: {
    12: {
      acc: { courses: [
        { name: "Class 12 Accountancy · all chapters one-shot", by: "Vishwaas Batch", list: "PLAhomlwJUwWbzSS0RgiVarP5rCvdXdm2g" },
        { name: "Class 12 Accounts · one video per chapter", by: "Chapter-wise one-shots", list: "PLytYcCwHZt2ycWshDMPS7ivbbGH57lfOK" },
        { name: "Class 12 Accounts 2026-27 live session", by: "2026-27 live", list: "PLR76vHGpX2KYIsDgK_SR1ViH3GJwM98TU" }
      ], videos: { pf: "QNNI5Gkziy0", ret: "-Q0WD5vQzg0", shc: "-Fs4rpQd64g" } },
      bst: { courses: [
        { name: "Class 12 Business Studies one-shots", by: "Vishwaas Batch", list: "PLAhomlwJUwWZQRJOX9WtkXvSLpj8gbMvh" },
        { name: "Class 12 Business Studies one-shots", by: "CS Payal Popli", list: "PLAxciooZTrO3hzG-jgArVPeMU1CUI8Dt7" }
      ], videos: { pom: "dMk-I2qwB5c", fmk: "nJUjYp9ASEM", plan: "lypeNxSeEnI" } },
      eco: { courses: [
        { name: "Class 12 Economics one-shots", by: "Session 2025-26", list: "PLkopYm71_zRwqmG9-B_73THIVrAZKKs9a" }
      ], videos: { ni: "6ZyTGIC1KqI", mb: "r4-6vwXqz68" } }
    },
    11: {
      acc: { courses: [
        { name: "Class 11 Accountancy one-shots", by: "Next Toppers", list: "PL9eUXvGUfo6j_A7wTB9aGpk1YML1vlnkX" },
        { name: "Class 11 Accountancy full course", by: "Magnet Brains", list: "PLVLoWQFkZbhVnojZEhD6XHce88AV2Rs13" }
      ], videos: { tb: "WaB-A6_ae78", dep: "A04_88DF5DM" } },
      bst: { courses: [
        { name: "Class 11 Business Studies one-shots", by: "Next Toppers", list: "PL9eUXvGUfo6hMwD8z3_66UxFHt8bS4Kpw" }
      ], videos: { fbo: "iyeXTr79Ia4", ppg: "-bhW7SOvxLM", sbe: "mERmK0ptp6E" } },
      eco: { courses: [
        { name: "Class 11 Economics one-shots (2026-27)", by: "Vishwaas Batch", list: "PLAhomlwJUwWY-143WQtLWKfRoPNJnZefB" },
        { name: "Class 11 Microeconomics one-shots", by: "Magnet Brains", list: "PLVLoWQFkZbhWQafwi3whxE1spoYM8PbyD" }
      ], videos: { col: "VsggIh743Pg", ps: "-rtzkrCdhkQ" } }
    }
  },

  // Official CBSE sample question papers (SQP) and marking schemes (MS), Class 12
  samplePapers: [
    { year: "2026-27", base: "https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/" },
    { year: "2025-26", base: "https://cbseacademic.nic.in/web_material/SQP/ClassXII_2025_26/" },
    { year: "2024-25", base: "https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/" }
  ],
  sqpSubjects: [
    { name: "Accountancy", file: "Accountancy", emoji: "📒" },
    { name: "Business Studies", file: "BusinessStudies", emoji: "💼" },
    { name: "Economics", file: "Economics", emoji: "📈" },
    { name: "Applied Mathematics", file: "Applied-Maths", emoji: "🧮" },
    { name: "Mathematics", file: "Maths", emoji: "➗" },
    { name: "English Core", file: "EnglishCore", emoji: "📝" }
  ],

  // Hours a typical student needs to finish one chapter (first reading + questions)
  chapterHours: { acc: 9, bst: 5, eco: 6 },

  careers: [
    { name: "Chartered Accountant (CA)", body: "ICAI", emoji: "🧾", path: "CA Foundation → Intermediate → 2-year articleship → Final", entry: "Register for CA Foundation after Class 12 (you can provisionally register after Class 12 boards).", time: "About 4.5–5 years", for: "You enjoy Accountancy, numbers and tax.", link: "https://www.icai.org" },
    { name: "Company Secretary (CS)", body: "ICSI", emoji: "⚖️", path: "CSEET → CS Executive → CS Professional + training", entry: "Clear CSEET (CS Executive Entrance Test) after Class 12.", time: "About 3–4 years", for: "You like company law, governance and compliance.", link: "https://www.icsi.edu" },
    { name: "Cost & Management Accountant (CMA)", body: "ICMAI", emoji: "🏭", path: "CMA Foundation → Intermediate → Final + training", entry: "Register for CMA Foundation after Class 12.", time: "About 3–4 years", for: "You like costing, budgeting and business numbers.", link: "https://icmai.in" },
    { name: "B.Com (Hons) / Economics (Hons)", body: "Central and state universities", emoji: "🎓", path: "3–4 year UG degree; DU and most central universities admit through CUET-UG", entry: "Take CUET-UG with the right domain subjects (Accountancy, BST, Economics, Maths).", time: "3–4 years", for: "You want a strong degree, alone or alongside CA/CS.", link: "https://cuet.nta.nic.in" },
    { name: "BBA / IPM (5-year management)", body: "IIMs and other B-schools", emoji: "📊", path: "IPMAT (IIM Indore, IIM Rohtak), JIPMAT, NPAT, SET and college-level tests", entry: "Most IPM tests need Maths in Class 12 or strong quantitative aptitude.", time: "3–5 years", for: "You see yourself in management, marketing or startups.", link: "https://www.iimidr.ac.in" },
    { name: "Law (BBA LLB / BA LLB)", body: "National Law Universities", emoji: "👩‍⚖️", path: "CLAT for NLUs; AILET for NLU Delhi; others via LSAT India / college tests", entry: "Open to any stream after Class 12.", time: "5 years", for: "You like reading, arguing and current affairs.", link: "https://consortiumofnlus.ac.in" },
    { name: "Finance: CFA / ACCA / Actuarial", body: "CFA Institute, ACCA, IAI", emoji: "💹", path: "ACCA and IAI (actuaries) can start after Class 12; CFA Level 1 in the last year of graduation", entry: "Actuarial needs strong Maths; ACCA gives exemptions with B.Com.", time: "2–5 years", for: "You want global finance, investments or risk.", link: "https://www.accaglobal.com" },
    { name: "Data, Economics and Analytics", body: "B.Sc / B.A. Economics, Statistics, BBA Analytics", emoji: "🧠", path: "CUET-UG or college tests; Maths in Class 12 helps a lot", entry: "Pick Maths or Applied Maths in Class 11–12 if you are leaning this way.", time: "3–4 years", for: "You enjoy graphs, data and problem-solving.", link: "https://cuet.nta.nic.in" }
  ]
};
