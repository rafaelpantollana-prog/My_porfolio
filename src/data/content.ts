// ── EDIT ME ──────────────────────────────────────────────────────────────
// Everything here is clearly-labelled SAMPLE content. Replace values with
// real information; pages re-render automatically. Never present sample
// rows as verified accomplishments.
//
export const PROFILE = {
  name: "John Rafael E. Pantollana",
  shortName: "John Rafael Pantollana",
  title: "Medical Student | Aspiring Physician | Research Enthusiast",
  tagline: "Medical Student · Future Physician",
  intro:
    "Driven by curiosity, grounded in compassion, and committed to lifelong learning. Documenting my journey through medicine, research, clinical practice, and professional growth.",
  email: "rafael.pantollana@gmail.com",
  phone: "+63 (000) 000-0000", // SAMPLE
  location: "Philippines",
  school: "Brokenshire Medical School",
  linkedin: "#", researchgate: "#", scholar: "#", // TODO: real profile URLs
  photo: "/my_profile-2.jpeg",
  stats: [
    { label: "Current role", value: "Medical Student" },
    { label: "Field", value: "Medicine & Healthcare" },
    { label: "Academic focus", value: "Clinical Medicine & Research" },
    { label: "Career goal", value: "Competent, compassionate physician" },
  ],
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "cv", label: "Curriculum Vitae" },
  { id: "clinical", label: "Clinical Journey" },
  { id: "research", label: "Research & Publications" },
  { id: "activities", label: "Activities & Leadership" },
  { id: "development", label: "Professional Development" },
  { id: "statement", label: "Personal Statement" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contact", label: "Contact" },
] as const;
export type PageId = (typeof NAV)[number]["id"];

export const ABOUT = {
  bio: [
    "I am a medical student pursuing a career in medicine with a strong interest in clinical learning, scientific inquiry, and patient-centered healthcare. My academic journey has shaped my appreciation for critical thinking, interdisciplinary collaboration, and the importance of evidence-based practice.",
    "I believe that becoming a physician extends beyond acquiring medical knowledge. It requires empathy, adaptability, integrity, and a lifelong commitment to improving the quality of healthcare.",
  ],
  // SAMPLE education rows — replace with real schools/years
  education: [
    { degree: "Doctor of Medicine (MD) — candidate", place: "Brokenshire Medical School", detail: "Add your years enrolled and year level (e.g. Medicine II)." },
    { degree: "Undergraduate degree — [your course?]", place: "Mindanao State University", detail: "Add your course, campus, and year graduated (honors if any)." },
    { degree: "Senior high / secondary education", place: "Your School", detail: "Sample row · graduating honors and relevant distinctions." },
  ],
  interests: ["Internal Medicine", "Clinical reasoning", "Evidence-based practice", "Public health", "Medical education", "Patient communication"],
  values: [
    { t: "Empathy first", d: "Clinical competence matters, but how a patient feels heard matters too. I try to listen before I conclude." },
    { t: "Integrity", d: "Honest documentation, honest limits. Asking for help is a clinical skill, not a weakness." },
    { t: "Curiosity", d: "Every case is a question. I keep a running list of things I do not yet understand." },
    { t: "Lifelong learning", d: "Medicine changes fast. Reading, feedback, and reflection are part of the job, not extras." },
  ],
  aspirations:
    "To become a competent, compassionate physician — one who combines sound clinical judgment with research literacy, teaches juniors generously, and serves communities that need doctors most.",
  beyond: "Outside the wards: reading, writing reflections, sports, music, and time with family and friends. [Replace with your real interests — teams, hobbies, instruments, causes.]",
};

export const JOURNEY = [
  { when: "Foundation", title: "Preclinical sciences", d: "Anatomy, physiology, biochemistry, pathology — building the vocabulary of disease." },
  { when: "Clinical years", title: "Hospital rotations", d: "Internal medicine, pediatrics, OB-GYN, surgery and more — learning at the bedside." },
  { when: "Research", title: "Inquiry & evidence", d: "Reading studies critically and, increasingly, contributing to them." },
  { when: "Service", title: "Community & leadership", d: "Outreach, student organizations, and volunteer work beyond the classroom." },
];

export const ROTATIONS = [
  { dept: "Internal Medicine", inst: "[Hospital — sample]", dates: "Sample dates", objectives: "Differential diagnosis, chronic disease management, presenting a complete case.", skills: ["History taking", "Physical examination", "Clinical reasoning", "Case presentation"], insight: "Sample reflection — replace with a real, de-identified learning moment." },
  { dept: "Pediatrics", inst: "[Hospital — sample]", dates: "Sample dates", objectives: "Growth & development assessment, pediatric examination, family communication.", skills: ["Developmental screening", "Patient communication", "Vital signs & growth charts"], insight: "Sample reflection — replace with your own. No patient-identifiable information." },
  { dept: "Obstetrics & Gynecology", inst: "[Hospital — sample]", dates: "Sample dates", objectives: "Prenatal care fundamentals, obstetric history, sensitive interviewing.", skills: ["Prenatal assessment", "Empathetic interviewing", "Basic obstetric procedures"], insight: "Sample reflection — replace with your own." },
  { dept: "Surgery", inst: "[Hospital — sample]", dates: "Sample dates", objectives: "Pre- and post-operative care, surgical asepsis, wound assessment.", skills: ["Surgical principles", "Wound care", "Operative assisting basics"], insight: "Sample reflection — replace with your own." },
  { dept: "Family & Community Medicine", inst: "[Health center — sample]", dates: "Sample dates", objectives: "Primary care, continuity of care, community health programs.", skills: ["Community health assessment", "Health education", "Referral judgment"], insight: "Sample reflection — replace with your own." },
  { dept: "Psychiatry", inst: "[Hospital — sample]", dates: "Sample dates", objectives: "Mental-status examination, therapeutic communication, stigma-free care.", skills: ["Mental status exam", "Therapeutic interviewing", "Risk assessment basics"], insight: "Sample reflection — replace with your own." },
];

export const SKILLS_TRACKER = [
  { skill: "History taking", pct: 65 },
  { skill: "Physical examination", pct: 58 },
  { skill: "Clinical reasoning", pct: 55 },
  { skill: "Patient communication", pct: 70 },
  { skill: "Case presentation", pct: 60 },
  { skill: "Medical documentation", pct: 62 },
  { skill: "Clinical procedures", pct: 42 },
]; // illustrative sample percentages — update as you grow

export const REFLECTIONS = [
  { title: "What a careful history can do", date: "Sample entry", text: "Replace with a de-identified reflection: what you noticed, what you missed, what you will do differently. Never include patient-identifiable information." },
  { title: "Feedback I keep rereading", date: "Sample entry", text: "Replace with a short entry on feedback from a consultant or resident — and the specific change you made because of it." },
  { title: "Uncertainty, handled honestly", date: "Sample entry", text: "Replace with a moment where you did not know — how you said so, what you did next, and what it taught you about asking for help early." },
];

export const RESEARCH = [
  { title: "Sample study title — replace with your real project", authors: "Pantollana JR, et al. (sample author list)", status: "Ongoing", venue: "University research colloquium (sample)", year: "20XX", abstract: "One or two sentences: the question you asked, what you did, and why it matters. This is placeholder text — do not cite it.", tag: "Clinical Medicine" },
  { title: "Sample retrospective chart review", authors: "Pantollana JR, Co-author (sample)", status: "Manuscript in preparation", venue: "Target journal — replace", year: "20XX", abstract: "Placeholder abstract. Replace with your actual study question, methods in brief, and status.", tag: "Evidence-Based Medicine" },
  { title: "Sample conference poster", authors: "Pantollana JR (sample)", status: "Presented (sample)", venue: "Student research conference — replace", year: "20XX", abstract: "Placeholder. Add the conference name, date, and a link to the poster PDF once you have one.", tag: "Medical Education" },
];
export const RESEARCH_TAGS = ["Clinical Medicine", "Public Health", "Pediatrics", "Medical Education", "Evidence-Based Medicine", "Healthcare Innovation"];

export const ACTIVITIES = [
  { role: "Sample leadership role", org: "Student organization — replace", dates: "20XX – present", d: "What you actually did: events led, team size, outcome. Placeholder text — replace with specifics.", kind: "Leadership" },
  { role: "Medical outreach volunteer", org: "Community program — sample", dates: "Sample dates", d: "Health screening, health education, or vaccination-drive support. Replace with the real program and your tasks.", kind: "Community service" },
  { role: "Academic organization member", org: "Pre-medical / medical society — sample", dates: "Sample dates", d: "Workshops attended, committees joined, skills gained. Replace with real memberships.", kind: "Academic" },
  { role: "Research assistant", org: "Research unit — sample", dates: "Sample dates", d: "Data collection, literature review, or ethics paperwork you handled. Replace with real duties.", kind: "Research" },
];

export const CERTS = [
  { name: "Basic Life Support (BLS)", org: "Replace with provider", year: "20XX", status: "Sample — add expiry date when certified" },
  { name: "Advanced Cardiovascular Life Support (ACLS)", org: "Replace with provider", year: "20XX", status: "Planned / sample" },
  { name: "Research ethics training", org: "PHREB / CITI or equiv. — replace", year: "20XX", status: "Sample" },
  { name: "Clinical skills workshops", org: "Replace with organizer", year: "20XX", status: "Sample" },
];
export const MEMBERSHIPS = [
  { name: "Medical student organization — replace", role: "Member (sample)", since: "20XX" },
  { name: "Professional / academic society — replace", role: "Member (sample)", since: "20XX" },
];
export const EVENTS = [
  { name: "Medical conference — replace name", date: "20XX", org: "Organizer — replace", takeaway: "Key takeaways placeholder: one idea you brought back to your studies or rotation." },
  { name: "Clinical workshop — replace name", date: "20XX", org: "Organizer — replace", takeaway: "Key takeaways placeholder: a skill practiced and what you would drill next." },
];

export const STATEMENT = [
  "Medicine is a discipline that demands both scientific understanding and human compassion. My journey toward becoming a physician is driven by the belief that knowledge becomes meaningful when it is used to serve others.",
  "As I continue my medical education, I aim to develop the clinical competence, intellectual curiosity, and professional integrity necessary to contribute meaningfully to patient care and the medical community.",
  "I view every clinical encounter, academic challenge, and research opportunity as a chance to grow—not only as a future physician but also as an individual committed to lifelong learning.",
];

export const CV_SECTIONS = [
  { id: "personal", title: "Personal information", items: [
    ["Full name", "John Rafael E. Pantollana"], ["Professional email", PROFILE.email],
    ["Contact number", PROFILE.phone + " (sample)"], ["Location", PROFILE.location], ["LinkedIn", "Placeholder link — replace"], ["Portfolio website", "This website"],
  ]},
  { id: "education", title: "Education", items: [
    ["Medical school", "Brokenshire Medical School — add years enrolled"], ["Undergraduate degree", "Mindanao State University — add course, campus & year graduated"],
    ["Previous education", "[Senior high / secondary?] — replace"], ["Academic distinctions", "Add real distinctions only — currently none listed"],
  ]},
  { id: "clinical", title: "Clinical experience", items: [
    ["Clinical rotations", "See Clinical Journey page (sample entries)"], ["Hospital affiliations", "Replace with real attachments"],
    ["Departments", "Internal Medicine · Pediatrics · OB-GYN · Surgery · FCM · Psychiatry"], ["Key learning", "Replace with your own de-identified highlights"],
  ]},
  { id: "research", title: "Research experience", items: [
    ["Research projects", "See Research page (sample projects)"], ["Presentations", "Replace with real conferences/venues"],
    ["Collaborations", "Replace with real mentors/collaborators"],
  ]},
  { id: "awards", title: "Awards & honors", items: [
    ["Academic distinctions", "No awards listed yet — add as earned"], ["Scholarships", "Replace with real scholarships"], ["Research awards", "Replace with real awards"],
  ]},
  { id: "leadership", title: "Leadership & extracurricular", items: [
    ["Student organizations", "See Activities page (sample rows)"], ["Community involvement", "Replace with real service"],
  ]},
  { id: "skills", title: "Skills", items: [
    ["Clinical", "History taking · physical examination · case presentation (developing)"],
    ["Research & data", "Literature review · basic statistics · reference management — replace with tools you actually use"],
    ["Communication", "Case presentations · patient education"], ["Languages", "English · Filipino — add others you truly speak"],
  ]},
  { id: "certs", title: "Certifications", items: [
    ["Basic Life Support", "Add when certified, with expiry"], ["ACLS", "Planned — add when certified"], ["Research ethics", "Add GCP/research-ethics training completed"],
  ]},
];

export type Milestone = { id: string; text: string; status: "not-started" | "in-progress" | "completed"; targetDate: string; note: string };
export type Phase = { id: string; num: string; title: string; subtitle: string; milestones: Milestone[] };
let n = 0; const m = (text: string, status: Milestone["status"] = "not-started"): Milestone => ({ id: `m${n++}`, text, status, targetDate: "", note: "" });

export const ROADMAP_SEED: Phase[] = [
  { id: "p1", num: "01", title: "Medical Education", subtitle: "Foundations of medical knowledge", milestones: [
    m("Complete preclinical medical education", "in-progress"), m("Develop foundational medical knowledge"),
    m("Strengthen clinical reasoning"), m("Participate in academic and research activities") ] },
  { id: "p2", num: "02", title: "Clinical Clerkship", subtitle: "Learning at the bedside", milestones: [
    m("Complete required clinical rotations"), m("Improve history-taking and physical examination"),
    m("Develop differential diagnosis skills"), m("Participate in case presentations"), m("Gain exposure to different specialties") ] },
  { id: "p3", num: "03", title: "Internship", subtitle: "Supervised clinical responsibility", milestones: [
    m("Complete postgraduate internship"), m("Develop supervised clinical competencies"),
    m("Improve patient management and communication"), m("Prepare for physician licensure examinations") ] },
  { id: "p4", num: "04", title: "Physician Licensure", subtitle: "Becoming a licensed physician", milestones: [
    m("Prepare for the Physician Licensure Examination"), m("Complete examination requirements"), m("Obtain professional registration and licensure") ] },
  { id: "p5", num: "05", title: "Residency Training", subtitle: "Specialty training", milestones: [
    m("Explore potential medical specialties"), m("Prepare application documents"), m("Secure a residency position"), m("Complete specialty training") ] },
  { id: "p6", num: "06", title: "Specialist Development", subtitle: "Depth, certification, scholarship", milestones: [
    m("Complete residency requirements"), m("Pursue relevant specialty certification"),
    m("Participate in research and academic activities"), m("Continue professional development") ] },
  { id: "p7", num: "07", title: "Long-Term Professional Goals", subtitle: "A career of service", milestones: [
    m("Become a competent and compassionate specialist"), m("Contribute to medical education"),
    m("Participate in meaningful research"), m("Support community healthcare initiatives") ] },
];
