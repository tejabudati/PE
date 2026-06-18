import { useState } from "react";

const PHASES = [
  {
    id: 1, code: "P1", title: "Foundation", weeks: "Weeks 1–4",
    icon: "📐", tagline: "Sharpen your tools before you build",
    color: { primary: "#2563eb", light: "#eff6ff", border: "#bfdbfe", tag: "#1d4ed8" },
    topics: [
      {
        title: "Civil Engineering Refresh", timing: "Week 1",
        items: [
          "Revise construction methods & sequences (RCC, steel, finishing works)",
          "Practice reading structural, civil & MEP drawings",
          "Understand BOQ (Bill of Quantities) and its role in planning",
          "Study project types: buildings, roads, bridges, industrial"
        ],
        resources: [
          { label: "NPTEL Civil Courses", url: "https://nptel.ac.in/courses/105" },
          { label: "YouTube: Civil Construction Methods", url: "https://www.youtube.com/results?search_query=civil+engineering+construction+methods+tutorial" }
        ]
      },
      {
        title: "Microsoft Project (MSP)", timing: "Week 2",
        items: [
          "Interface, views & Gantt chart navigation",
          "Creating tasks, milestones and summary tasks",
          "Setting dependencies: FS, SS, FF, SF with lag/lead",
          "Basic resource assignment, printing and exporting"
        ],
        resources: [
          { label: "Udemy: MS Project Beginner to Pro", url: "https://www.udemy.com/topic/microsoft-project/" },
          { label: "LinkedIn Learning: MS Project", url: "https://www.linkedin.com/learning/topics/microsoft-project" }
        ]
      },
      {
        title: "Core Scheduling Theory", timing: "Weeks 3–4",
        items: [
          "CPM (Critical Path Method) — manual forward & backward pass",
          "WBS (Work Breakdown Structure) design principles",
          "Float analysis: Total Float vs Free Float",
          "PERT, schedule network diagrams: AON and AOA",
          "Hammock activities, milestones and fragnets"
        ],
        resources: [
          { label: "Planning Engineer Est. (YouTube)", url: "https://www.youtube.com/@PlanningEngineerEst" },
          { label: "PMI PMBOK Guide", url: "https://www.pmi.org/pmbok-guide-standards" }
        ]
      },
      {
        title: "Excel for Planning", timing: "Parallel — all 4 weeks",
        items: [
          "VLOOKUP, INDEX-MATCH, SUMIF — master all three",
          "Pivot Tables and Pivot Charts for progress summaries",
          "Creating S-Curves manually in Excel",
          "Conditional formatting and KPI dashboards",
          "Data validation, dropdowns, named ranges"
        ],
        resources: [
          { label: "ExcelJet.net", url: "https://exceljet.net" },
          { label: "Chandoo.org — Excel for PM", url: "https://chandoo.org" }
        ]
      }
    ]
  },
  {
    id: 2, code: "P2", title: "Primavera P6 + Planning Core", weeks: "Weeks 5–10",
    icon: "📊", tagline: "The one tool that gets you hired",
    color: { primary: "#d97706", light: "#fffbeb", border: "#fcd34d", tag: "#b45309" },
    topics: [
      {
        title: "Primavera P6 Basics", timing: "Weeks 5–6",
        items: [
          "Install P6 Professional / understand P6 EPPM architecture",
          "Enterprise Project Structure (EPS) & OBS setup",
          "Creating projects, setting calendars and properties",
          "Building WBS in P6 — hierarchy and activity codes",
          "Adding activities, durations, milestones",
          "Setting relationships (FS, SS, FF, SF) with lag/lead",
          "Assigning resources and roles to activities"
        ],
        resources: [
          { label: "Plan Academy — P6 Training", url: "https://www.planacademy.com" },
          { label: "Udemy: Primavera P6 Complete", url: "https://www.udemy.com/topic/primavera-p6/" },
          { label: "Oracle Primavera Official Training", url: "https://education.oracle.com" }
        ]
      },
      {
        title: "Primavera P6 Advanced", timing: "Weeks 7–8",
        items: [
          "Setting and managing the Baseline schedule",
          "Schedule compression: fast-tracking vs crashing",
          "Resource leveling and peak resource optimization",
          "Updating progress: actual dates, % complete, remaining duration",
          "Global Change for batch editing activities",
          "Custom reports, layouts and filters",
          "Exporting: PDF, Excel (.xlsx), XER file formats"
        ],
        resources: [
          { label: "Oracle P6 User Manual (Official)", url: "https://docs.oracle.com/cd/F25601_01/client_d/index.htm" },
          { label: "YouTube: P6 Advanced Tutorials", url: "https://www.youtube.com/results?search_query=primavera+p6+advanced+tutorial" }
        ]
      },
      {
        title: "Earned Value Management (EVM)", timing: "Week 9",
        items: [
          "PV (Planned Value), EV (Earned Value), AC (Actual Cost)",
          "SPI (Schedule Performance Index) calculation & interpretation",
          "CPI (Cost Performance Index) calculation & interpretation",
          "EAC (Estimate at Completion) forecasting methods",
          "Set up EVM tracking in Primavera P6",
          "Report EVM data for project health reviews"
        ],
        resources: [
          { label: "PMI — EVM Practice Standard", url: "https://www.pmi.org" },
          { label: "YouTube: EVM for Civil Engineers", url: "https://www.youtube.com/results?search_query=earned+value+management+civil+engineering" }
        ]
      },
      {
        title: "S-Curves & Progress Reporting", timing: "Week 10",
        items: [
          "Generate S-Curves from P6 data exports",
          "Planned vs Actual progress curves analysis",
          "Create 3-week and 6-week Look-Ahead Schedules",
          "Structure a standard Monthly Progress Report",
          "Build a KPI tracking dashboard in Excel",
          "Variance analysis: SV, CV and schedule interpretation"
        ],
        resources: [
          { label: "Planning Engineer Est — S-Curve Tutorial", url: "https://www.youtube.com/@PlanningEngineerEst" },
          { label: "Smartsheet: Monthly Report Templates", url: "https://www.smartsheet.com/construction-project-monthly-report-templates" }
        ]
      }
    ]
  },
  {
    id: 3, code: "P3", title: "Contracts, Claims & Advanced", weeks: "Weeks 11–16",
    icon: "⚖️", tagline: "What separates good planners from great ones",
    color: { primary: "#7c3aed", light: "#f5f3ff", border: "#ddd6fe", tag: "#6d28d9" },
    topics: [
      {
        title: "FIDIC Contracts for Planning Engineers", timing: "Weeks 11–12",
        items: [
          "FIDIC suite overview: Red, Yellow, Silver, Gold Books",
          "Clause 8 — Commencement, Delays & Suspension (critical!)",
          "Clause 20 — Claims process and notice requirements",
          "Contractor's programme obligations under FIDIC",
          "Notice requirements: when and how to serve delay notices",
          "Variation orders, change management, and schedule impact",
          "Practical contractor vs employer scenarios on delays"
        ],
        resources: [
          { label: "FIDIC Official Website", url: "https://fidic.org" },
          { label: "YouTube: FIDIC for Engineers", url: "https://www.youtube.com/results?search_query=FIDIC+contract+planning+engineer+explained" }
        ]
      },
      {
        title: "Delay Analysis Techniques", timing: "Weeks 13–14",
        items: [
          "Types of delays: Excusable, Compensable, Concurrent, Culpable",
          "As-Planned vs As-Built delay analysis method",
          "Time Impact Analysis (TIA) — step-by-step method",
          "Windows Analysis — most legally defensible method",
          "Impacted As-Planned (IAP) method",
          "Preparing a complete EOT (Extension of Time) claim",
          "Writing a professional delay analysis report"
        ],
        resources: [
          { label: "AACE International", url: "https://web.aace.org" },
          { label: "SCL Delay & Disruption Protocol", url: "https://www.scl.org.uk/resources/delay-disruption-protocol" },
          { label: "YouTube: EOT Claims Tutorial", url: "https://www.youtube.com/results?search_query=delay+analysis+planning+engineer+EOT+claim" }
        ]
      },
      {
        title: "Risk Management in Planning", timing: "Week 15",
        items: [
          "Risk identification and categorization (RBS structure)",
          "Risk register creation and ongoing maintenance",
          "Qualitative risk: probability × impact matrix",
          "Quantitative risk: Monte Carlo simulation basics",
          "Schedule Risk Analysis (SRA) using Oracle Primavera Risk",
          "Mitigation strategies, contingency buffers & response plans"
        ],
        resources: [
          { label: "PMI Risk Management Standard", url: "https://www.pmi.org" },
          { label: "Oracle Primavera Risk Analysis", url: "https://www.oracle.com/industries/construction-engineering/primavera-risk-analysis/" }
        ]
      },
      {
        title: "Power BI for Planning Dashboards", timing: "Week 16",
        items: [
          "Power BI Desktop interface and navigation",
          "Connecting Power BI to P6 Excel exports",
          "Building visual Gantt-like progress reports",
          "Creating KPI cards: SPI, CPI, progress %",
          "Publish and share dashboards with project teams",
          "Build a complete construction KPI dashboard from scratch"
        ],
        resources: [
          { label: "Microsoft Power BI Learning", url: "https://learn.microsoft.com/en-us/power-bi/" },
          { label: "Udemy: Power BI for Project Management", url: "https://www.udemy.com/topic/power-bi/" }
        ]
      }
    ]
  },
  {
    id: 4, code: "P4", title: "Job Ready", weeks: "Weeks 17–24",
    icon: "🎯", tagline: "Package your skills, enter the market, crack the job",
    color: { primary: "#059669", light: "#ecfdf5", border: "#a7f3d0", tag: "#047857" },
    topics: [
      {
        title: "Build Your Planning Portfolio", timing: "Weeks 17–19",
        items: [
          "Create a baseline schedule for a 20-storey building project in P6",
          "Create a full road/highway construction schedule in P6",
          "Develop a complete Monthly Progress Report with S-curves",
          "Prepare an EOT claim document based on a hypothetical delay",
          "Build a 3-month look-ahead schedule with resource histogram",
          "Create Excel KPI dashboard and a Power BI visual report",
          "Package everything as a PDF — your planning engineer showcase"
        ],
        resources: [
          { label: "Plan Academy — Sample P6 Files", url: "https://www.planacademy.com" },
          { label: "Oracle P6 Sample Project Data", url: "https://docs.oracle.com" }
        ]
      },
      {
        title: "Certifications (Start from Phase 3)", timing: "Weeks 20–22",
        items: [
          "Oracle Primavera P6 Certified Implementation Specialist",
          "PMI-SP (Scheduling Professional) — apply and prepare",
          "CAPM (Certified Associate in PM) as a stepping stone",
          "AACE CCP / PSP certification path — long-term career goal",
          "Autodesk Construction Cloud basics (bonus — fast-growing demand)"
        ],
        resources: [
          { label: "Oracle P6 Certification", url: "https://education.oracle.com/oracle-primavera-p6/pFamily_284" },
          { label: "PMI Certifications Portal", url: "https://www.pmi.org/certifications" },
          { label: "AACE International Certifications", url: "https://web.aace.org/education/certifications/" }
        ]
      },
      {
        title: "Interview Preparation", timing: "Weeks 22–23",
        items: [
          "Study 50+ common Planning Engineer interview questions",
          "Practice: 'How would you handle a 2-month employer-caused delay?'",
          "Walk interviewers through your P6 portfolio projects confidently",
          "FIDIC clause-based situational questions (Clauses 8 & 20)",
          "EVM calculation drills: SPI, CPI, EAC from data tables",
          "Prepare your 2-minute intro tailored for a planning role",
          "Record mock interviews on your phone — review and improve"
        ],
        resources: [
          { label: "YouTube: Planning Engineer Interview Q&A", url: "https://www.youtube.com/results?search_query=planning+engineer+interview+questions+answers" },
          { label: "Glassdoor: Planning Engineer Reviews", url: "https://www.glassdoor.com/Job/planning-engineer-jobs-SRCH_KO0,17.htm" }
        ]
      },
      {
        title: "Apply, Network & Land the Job", timing: "Weeks 23–24 (start earlier!)",
        items: [
          "Optimize LinkedIn for 'Planning Engineer + Primavera P6' keywords",
          "Create profiles on Naukri.com, Indeed.co.in, GulfTalent, Bayt.com",
          "Target India: L&T, Tata Projects, Shapoorji, AFCONS, NCC, Megha",
          "Gulf market: UAE, Qatar, KSA — very high demand, tax-free salary",
          "Connect with 10 Planning Engineers on LinkedIn every week",
          "Join PMI India and AACE India chapters for networking",
          "Apply for Junior / Assistant Planning Engineer roles first"
        ],
        resources: [
          { label: "Naukri: Planning Engineer Jobs", url: "https://www.naukri.com/planning-engineer-jobs" },
          { label: "GulfTalent: Planning Jobs", url: "https://www.gulftalent.com/jobs/planning-engineer" },
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/planning-engineer-jobs" }
        ]
      }
    ]
  }
];

const HABITS = [
  { icon: "🌅", title: "Morning Review — 30 min", desc: "6:30–7 AM: Re-read yesterday's notes. This alone triples retention." },
  { icon: "📚", title: "Core Study Block — 2 hrs", desc: "7–9 AM: Deep learning. Phone off. One topic at a time. No multitasking." },
  { icon: "💻", title: "Evening Practice — 1.5 hrs", desc: "7–8:30 PM: Hands-on P6/MSP/Excel. No theory — just doing things." },
  { icon: "📝", title: "Learning Log — 15 min", desc: "9 PM: Note what you studied, what confused you, what's next." },
  { icon: "🌐", title: "Weekly LinkedIn Post", desc: "Share 1 thing you learned weekly. Builds your planning engineer personal brand." },
  { icon: "🔁", title: "Sunday Self-Review", desc: "Every Sunday: what did I complete? What slipped? Reset the week." },
  { icon: "🤝", title: "Connect 2–3 People Weekly", desc: "Message Planning Engineers on LinkedIn. Ask one good, specific question." },
  { icon: "🚫", title: "Avoid This Trap", desc: "Don't binge-watch tutorials. Practice beats theory 10:1. Open P6 daily." }
];

const MARKET = [
  { region: "🇮🇳 India — Entry Level", salary: "₹3–6 LPA", note: "L&T, Tata Projects, AFCONS, NCC, Megha Engg, Shapoorji" },
  { region: "🇮🇳 India — 2–4 Yrs Exp", salary: "₹7–15 LPA", note: "With P6 + FIDIC knowledge. Metro, highway & infra projects" },
  { region: "🇦🇪 UAE / Gulf", salary: "AED 8k–18k/mo", note: "Tax-free. Must know P6 + FIDIC. High demand always." },
  { region: "🇶🇦 Qatar / KSA", salary: "QAR 7k–16k/mo", note: "Post-FIFA infra + Vision 2030 mega projects — massive demand" },
];

const COMPANIES = [
  "Larsen & Toubro (L&T)", "Tata Projects", "Shapoorji Pallonji", "AFCONS Infrastructure",
  "NCC Limited", "Megha Engineering", "J Kumar Infraprojects", "IRB Infrastructure",
  "Dilip Buildcon", "KEC International", "RVNL", "NHAI Contractors",
  "JLL India", "CBRE India", "Cushman & Wakefield"
];

export default function App() {
  const [checked, setChecked] = useState({});
  const [openPhase, setOpenPhase] = useState(1);
  const [openTopic, setOpenTopic] = useState(null);
  const [tab, setTab] = useState("roadmap");

  const toggle = (p, t, i) => {
    const k = `${p}-${t}-${i}`;
    setChecked(prev => ({ ...prev, [k]: !prev[k] }));
  };

  const phaseProgress = (pi) => {
    const ph = PHASES[pi];
    let tot = 0, done = 0;
    ph.topics.forEach((tp, ti) => tp.items.forEach((_, ii) => {
      tot++; if (checked[`${pi}-${ti}-${ii}`]) done++;
    }));
    return tot ? Math.round(done / tot * 100) : 0;
  };

  const totalProg = () => {
    let tot = 0, done = 0;
    PHASES.forEach((ph, pi) => ph.topics.forEach((tp, ti) => tp.items.forEach((_, ii) => {
      tot++; if (checked[`${pi}-${ti}-${ii}`]) done++;
    })));
    return tot ? Math.round(done / tot * 100) : 0;
  };

  const prog = totalProg();

  return (
    <div style={{ background: "#f0f4f8", minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", paddingBottom: "40px" }}>

      {/* ── HEADER ── */}
      <div style={{
        background: "linear-gradient(135deg, #0d1f3c 0%, #1a3a6c 60%, #0d3b6e 100%)",
        padding: "28px 20px 22px", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: "linear-gradient(#60a5fa 1px, transparent 1px), linear-gradient(90deg, #60a5fa 1px, transparent 1px)",
          backgroundSize: "30px 30px"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "2.5px", color: "#f59e0b", fontWeight: "700", marginBottom: "6px", textTransform: "uppercase" }}>MENTOR DASHBOARD</div>
              <h1 style={{ margin: 0, fontSize: "21px", fontWeight: "800", color: "white", lineHeight: 1.2 }}>
                Planning Engineer<br /><span style={{ color: "#f59e0b" }}>Mastery Roadmap</span>
              </h1>
              <p style={{ margin: "7px 0 0", color: "rgba(255,255,255,0.6)", fontSize: "12px" }}>6-month programme · 24 weeks · 4 phases</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "14px", padding: "14px 18px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: "32px", fontWeight: "900", color: prog >= 80 ? "#34d399" : prog >= 40 ? "#f59e0b" : "#60a5fa", lineHeight: 1 }}>{prog}%</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", marginTop: "3px", textTransform: "uppercase", letterSpacing: "1px" }}>Complete</div>
            </div>
          </div>
          <div style={{ marginTop: "18px" }}>
            <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", marginBottom: "6px", letterSpacing: "1px", textTransform: "uppercase" }}>Phase Progress</div>
            <div style={{ display: "flex", gap: "6px" }}>
              {PHASES.map((ph, pi) => {
                const pp = phaseProgress(pi);
                return (
                  <div key={pi} style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                      <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.5)", fontWeight: "700" }}>P{ph.id}</span>
                      <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)" }}>{pp}%</span>
                    </div>
                    <div style={{ height: "5px", borderRadius: "99px", background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                      <div style={{ height: "100%", borderRadius: "99px", background: pp === 100 ? "#34d399" : ph.color.primary, width: `${pp}%`, transition: "width 0.4s ease" }} />
                    </div>
                    <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>{ph.weeks}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 16px", display: "flex" }}>
        {[
          { id: "roadmap", label: "📋  Roadmap" },
          { id: "habits", label: "⚡  Habits" },
          { id: "market", label: "💼  Job Market" }
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "12px 14px", border: "none", background: "transparent", cursor: "pointer",
            fontWeight: "600", fontSize: "13px",
            borderBottom: tab === t.id ? "3px solid #f59e0b" : "3px solid transparent",
            color: tab === t.id ? "#0d1f3c" : "#64748b", marginBottom: "-1px"
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "14px", maxWidth: "840px", margin: "0 auto" }}>

        {/* ══ ROADMAP ══ */}
        {tab === "roadmap" && PHASES.map((ph, pi) => {
          const pp = phaseProgress(pi);
          const isOpen = openPhase === ph.id;
          return (
            <div key={pi} style={{
              marginBottom: "10px", borderRadius: "12px", overflow: "hidden",
              boxShadow: isOpen ? "0 4px 20px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.06)",
              border: `1px solid ${isOpen ? ph.color.primary : "#e2e8f0"}`
            }}>
              <div onClick={() => setOpenPhase(isOpen ? null : ph.id)} style={{
                background: isOpen ? `linear-gradient(135deg, ${ph.color.primary}f0, ${ph.color.primary}c0)` : "#fff",
                padding: "13px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "11px",
                userSelect: "none"
              }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                  background: isOpen ? "rgba(255,255,255,0.18)" : ph.color.light,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px"
                }}>{ph.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: "800", fontSize: "14px", color: isOpen ? "#fff" : "#0d1f3c" }}>Phase {ph.id}: {ph.title}</span>
                    <span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "99px", fontWeight: "600",
                      background: isOpen ? "rgba(255,255,255,0.18)" : ph.color.light, color: isOpen ? "#fff" : ph.color.tag }}>
                      {ph.weeks}
                    </span>
                    {pp === 100 && <span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "99px", background: "#d1fae5", color: "#065f46", fontWeight: "700" }}>✓ Done</span>}
                  </div>
                  <div style={{ fontSize: "11px", color: isOpen ? "rgba(255,255,255,0.7)" : "#64748b", marginTop: "2px", fontStyle: "italic" }}>{ph.tagline}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "17px", fontWeight: "800", color: isOpen ? "#fff" : ph.color.primary }}>{pp}%</div>
                    <div style={{ width: "48px", height: "4px", borderRadius: "99px", background: isOpen ? "rgba(255,255,255,0.22)" : "#e2e8f0", overflow: "hidden" }}>
                      <div style={{ height: "100%", background: isOpen ? "rgba(255,255,255,0.85)" : ph.color.primary, width: `${pp}%`, borderRadius: "99px" }} />
                    </div>
                  </div>
                  <span style={{ color: isOpen ? "rgba(255,255,255,0.65)" : "#94a3b8", fontSize: "14px" }}>{isOpen ? "▲" : "▼"}</span>
                </div>
              </div>

              {isOpen && (
                <div style={{ background: "#fafbff", padding: "12px" }}>
                  {ph.topics.map((tp, ti) => {
                    const tk = `${pi}-${ti}`;
                    const isTopicOpen = openTopic === tk;
                    const done = tp.items.filter((_, ii) => checked[`${pi}-${ti}-${ii}`]).length;
                    const complete = done === tp.items.length;
                    return (
                      <div key={ti} style={{
                        marginBottom: "7px", borderRadius: "8px", overflow: "hidden",
                        border: `1px solid ${isTopicOpen ? ph.color.border : "#e2e8f0"}`, background: "#fff"
                      }}>
                        <div onClick={() => setOpenTopic(isTopicOpen ? null : tk)} style={{
                          padding: "10px 13px", cursor: "pointer", display: "flex", alignItems: "center", gap: "9px",
                          background: complete ? "#f0fdf4" : isTopicOpen ? ph.color.light : "#fff"
                        }}>
                          <div style={{
                            width: "24px", height: "24px", borderRadius: "50%", flexShrink: 0, fontSize: "11px", fontWeight: "700",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            background: complete ? "#10b981" : done > 0 ? ph.color.primary : "#e2e8f0",
                            color: complete || done > 0 ? "#fff" : "#94a3b8"
                          }}>
                            {complete ? "✓" : done > 0 ? done : "○"}
                          </div>
                          <div style={{ flex: 1 }}>
                            <span style={{ fontWeight: "600", fontSize: "13px", color: "#0d1f3c" }}>{tp.title}</span>
                            <span style={{ fontSize: "11px", color: "#94a3b8", marginLeft: "7px" }}>{tp.timing}</span>
                          </div>
                          <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: "600" }}>{done}/{tp.items.length}</span>
                          <span style={{ fontSize: "12px", color: "#94a3b8" }}>{isTopicOpen ? "▲" : "▼"}</span>
                        </div>

                        {isTopicOpen && (
                          <div style={{ padding: "11px 13px", borderTop: `1px solid ${ph.color.border}` }}>
                            <div style={{ fontSize: "10px", fontWeight: "700", color: "#64748b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "7px" }}>
                              Learning Checklist
                            </div>
                            {tp.items.map((item, ii) => {
                              const k = `${pi}-${ti}-${ii}`;
                              const ck = !!checked[k];
                              return (
                                <div key={ii} onClick={() => toggle(pi, ti, ii)} style={{
                                  display: "flex", alignItems: "flex-start", gap: "9px", padding: "6px 7px",
                                  borderRadius: "6px", cursor: "pointer", marginBottom: "1px",
                                  background: ck ? "#f0fdf4" : "transparent"
                                }}>
                                  <div style={{
                                    width: "17px", height: "17px", borderRadius: "4px", flexShrink: 0, marginTop: "1px",
                                    border: `2px solid ${ck ? "#10b981" : "#cbd5e1"}`,
                                    background: ck ? "#10b981" : "#fff",
                                    display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "10px", fontWeight: "700"
                                  }}>{ck ? "✓" : ""}</div>
                                  <span style={{ fontSize: "12px", color: ck ? "#6b7280" : "#374151", textDecoration: ck ? "line-through" : "none", lineHeight: 1.45 }}>{item}</span>
                                </div>
                              );
                            })}
                            {tp.resources.length > 0 && (
                              <div style={{ marginTop: "11px" }}>
                                <div style={{ fontSize: "10px", fontWeight: "700", color: "#64748b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "6px" }}>Resources</div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                                  {tp.resources.map((r, ri) => (
                                    <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" style={{
                                      fontSize: "11px", padding: "3px 10px", borderRadius: "99px",
                                      background: ph.color.light, color: ph.color.tag,
                                      textDecoration: "none", border: `1px solid ${ph.color.border}`, fontWeight: "600"
                                    }}>↗ {r.label}</a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* ══ HABITS ══ */}
        {tab === "habits" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6c)", borderRadius: "12px", padding: "16px", color: "white", marginBottom: "14px" }}>
              <div style={{ fontWeight: "800", fontSize: "15px", marginBottom: "6px" }}>⚠️ Mentor's Ground Rule</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.78)", lineHeight: 1.65 }}>
                You don't need 8 hrs a day. You need <strong style={{ color: "#f59e0b" }}>3 consistent hours daily, no exception</strong>.
                One missed day is fine. Two in a row is a pattern. That year in IT? Not wasted — your logical thinking, Excel exposure
                and tech comfort are your <strong style={{ color: "#f59e0b" }}>secret edge</strong> over every other civil fresher.
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "9px", marginBottom: "14px" }}>
              {HABITS.map((h, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: "10px", padding: "15px", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                  <div style={{ fontSize: "24px", marginBottom: "7px" }}>{h.icon}</div>
                  <div style={{ fontWeight: "700", fontSize: "13px", color: "#0d1f3c", marginBottom: "4px" }}>{h.title}</div>
                  <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.5 }}>{h.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: "12px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <div style={{ fontWeight: "700", fontSize: "14px", color: "#0d1f3c", marginBottom: "12px" }}>📅 Ideal Daily Schedule</div>
              {[
                { time: "6:30 – 7:00 AM", act: "Review previous session notes", bg: "#eff6ff" },
                { time: "7:00 – 9:00 AM", act: "Core learning — video + reading (phone off, one topic)", bg: "#fff7ed" },
                { time: "During day", act: "Observe real construction around you — connect theory to reality", bg: "#f0fdf4" },
                { time: "7:00 – 8:30 PM", act: "Hands-on practice — P6 / MSP / Excel (doing, not watching)", bg: "#fdf4ff" },
                { time: "9:00 – 9:15 PM", act: "Log progress in your Learning Log + plan tomorrow", bg: "#fefce8" }
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", gap: "11px", alignItems: "center", padding: "10px 11px", borderRadius: "7px", background: s.bg, marginBottom: "5px" }}>
                  <div style={{ fontSize: "11px", fontWeight: "700", color: "#475569", minWidth: "130px", flexShrink: 0 }}>{s.time}</div>
                  <div style={{ fontSize: "12px", color: "#374151" }}>{s.act}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ JOB MARKET ══ */}
        {tab === "market" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "9px", marginBottom: "12px" }}>
              {MARKET.map((m, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: "10px", padding: "15px", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                  <div style={{ fontWeight: "700", fontSize: "12px", color: "#374151", marginBottom: "5px" }}>{m.region}</div>
                  <div style={{ fontSize: "20px", fontWeight: "900", color: "#0d1f3c", marginBottom: "5px" }}>{m.salary}</div>
                  <div style={{ fontSize: "11px", color: "#64748b" }}>{m.note}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: "12px", padding: "15px", marginBottom: "10px", border: "1px solid #e2e8f0" }}>
              <div style={{ fontWeight: "700", fontSize: "14px", color: "#0d1f3c", marginBottom: "11px" }}>🏢 Top Target Companies — India</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {COMPANIES.map((c, i) => (
                  <span key={i} style={{ padding: "4px 11px", borderRadius: "99px", background: "#eff6ff", color: "#1d4ed8", fontSize: "11px", fontWeight: "600", border: "1px solid #bfdbfe" }}>{c}</span>
                ))}
              </div>
            </div>
            <div style={{ background: "#fffbeb", borderRadius: "12px", padding: "15px", border: "1px solid #f59e0b" }}>
              <div style={{ fontWeight: "800", fontSize: "14px", color: "#92400e", marginBottom: "10px" }}>🔥 Mentor's Edge: What Actually Gets You Hired</div>
              {[
                "Most freshers only know theory. You'll walk into interviews with a real P6 schedule portfolio. That alone puts you in the top 10%.",
                "P6 certification is respected but rare among Indian freshers — getting it before the crowd gives you a visible edge on every application.",
                "Gulf market pays 3–5× India salaries. With 1–2 good years of P6 experience, UAE/Qatar becomes a realistic short-term target.",
                "Your IT background means Power BI and Excel dashboards will come faster to you than to pure civil folks. That's a genuine differentiator — own it."
              ].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", fontSize: "12px", color: "#78350f", lineHeight: 1.55, marginBottom: "8px" }}>
                  <span style={{ flexShrink: 0, fontWeight: "800", color: "#f59e0b" }}>0{i + 1}</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "16px", padding: "11px", background: "#e2e8f0", borderRadius: "8px", fontSize: "11px", color: "#64748b" }}>
          Tick items as you complete them · Come back and update your progress · You've got this 🏗️
        </div>
      </div>
    </div>
  );
}
