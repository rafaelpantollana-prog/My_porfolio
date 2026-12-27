// ── EDIT ME ──────────────────────────────────────────────────────────────
// Everything here is clearly-labelled SAMPLE content. Replace values with
// real information; pages re-render automatically. Never present sample
// rows as verified accomplishments.
//
export const PROFILE = {
  name: "John Rafael E. Pantollana",
  shortName: "John Rafael Pantollana",
  title: "Medical Student | Psychology Graduate | Research Enthusiast",
  tagline: "Medical Student · Future Physician",
  intro:
    "Driven by curiosity, grounded in compassion, and committed to lifelong learning. Documenting my journey through medicine, research, clinical practice, and professional growth.",
  email: "rafael.pantollana@gmail.com",
  phone: "+63 (000) 000-0000", // SAMPLE
  location: "Davao City, Philippines",
  school: "Brokenshire College School of Medicine",
  facebook: "https://www.facebook.com/rafael.pantollana",
  linkedin: "https://www.linkedin.com/in/john-rafael-pantollana-57303b243/",
  photo: "/my_profile-2.jpeg",
  stats: [
    { label: "Current role", value: "3rd yr Medical Student" },
    { label: "Field", value: "Medicine & Healthcare" },
    { label: "Academic focus", value: "Clinical Medicine & Research" },
  ],
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "cv", label: "Curriculum Vitae" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contact", label: "Contact" },
] as const;
export type PageId = (typeof NAV)[number]["id"];

export const ABOUT = {
  bio: [
    "Medicine is a discipline that demands both scientific understanding and human compassion. My journey toward becoming a physician is driven by the belief that knowledge becomes meaningful when it is used to serve others.",
    "As I continue my medical education, I aim to develop the clinical competence, intellectual curiosity, and professional integrity necessary to contribute meaningfully to patient care and the medical community.",
  ],
};

export const RESEARCH_PUBLICATION = {
  title: "Proximity to Action: How Psychological Distance Moderates the Relationship of Eco-Anxiety and Pro-environmental Behavior",
  award: "Department Best Thesis Award",
  presentedAt: [
    "Presented at 2024I CUNSI — The International Conference on UN SDGs on Social Innovation",
    "Presented at MSU-IIT 14th Undergraduate Research Colloquium (May 27, 2024)",
  ],
};

export const JOURNEY = [
  { when: "Foundation", title: "Preclinical sciences", d: "Anatomy, physiology, biochemistry, pathology — building the vocabulary of disease." },
  { when: "Clinical years", title: "Hospital rotations", d: "Internal medicine, pediatrics, OB-GYN, surgery and more — learning at the bedside." },
  { when: "Research", title: "Inquiry & evidence", d: "Reading studies critically and, increasingly, contributing to them." },
  { when: "Service", title: "Community & leadership", d: "Outreach, student organizations, and volunteer work beyond the classroom." },
];

export const CV_SECTIONS = [
  { id: "education", title: "Education", items: [
    ["Medical school", "Brokenshire College School of Medicine — add years enrolled"], ["Undergraduate degree", "Mindanao State University — add course, campus & year graduated"],
    ["Previous education", "[Senior high / secondary?] — replace"], ["Academic distinctions", "Add real distinctions only — currently none listed"],
  ]},
  { id: "clinical", title: "Clinical experience", items: [
    ["Clinical rotations", "Sample entries — replace with real rotations"], ["Hospital affiliations", "Replace with real attachments"],
    ["Departments", "Internal Medicine · Pediatrics · OB-GYN · Surgery · FCM · Psychiatry"], ["Key learning", "Replace with your own de-identified highlights"],
  ]},
  { id: "research", title: "Research experience", items: [
    ["Research projects", "Sample projects — replace with real projects"], ["Presentations", "Replace with real conferences/venues"],
    ["Collaborations", "Replace with real mentors/collaborators"],
  ]},
  { id: "awards", title: "Awards & honors", items: [
    ["Academic distinctions", "No awards listed yet — add as earned"], ["Scholarships", "Replace with real scholarships"], ["Research awards", "Replace with real awards"],
  ]},
  { id: "leadership", title: "Leadership & extracurricular", items: [
    ["Student organizations", "Sample rows — replace with real memberships"], ["Community involvement", "Replace with real service"],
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
