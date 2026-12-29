// ── EDIT ME ──────────────────────────────────────────────────────────────
// Everything here is clearly-labelled SAMPLE content. Replace values with
// real information; pages re-render automatically. Never present sample
// rows as verified accomplishments.
//
import cot1 from "../assets/cot1.jpg";
import cot2 from "../assets/cot2.jpg";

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

export const ACADEMIC_ACHIEVEMENTS = {
  // Oldest to most recent. Competitions & leadership belong to the MSU-IIT entry.
  education: [
    {
      school: "Mindanao State University – Iligan Institute of Technology (MSU-IIT) Integrated Developmental School",
      program: "Humanities and Social Sciences (HUMSS)",
      period: "2018–2020",
      recognitions: ["With High Honor"],
      competitions: [],
      leadership: [],
    },
    {
      school: "Mindanao State University – Iligan Institute of Technology (MSU-IIT)",
      program: "Bachelor of Science in Psychology",
      period: "2020–2024",
      recognitions: ["Magna Cum Laude", "Department Best Thesis Award"],
      competitions: [
        {
          title: "CASS Days Radio Broadcasting",
          period: "2025",
          results: ["Champion", "Best Speaker"],
        },
        {
          title: "PAKASAN Radio Broadcasting",
          period: "2025",
          results: ["2nd Runner Up"],
        },
      ],
      leadership: [
        {
          organization: "CASS Executive Council",
          role: "Ways and Means Associate Secretary",
          period: "2019–2020",
        },
        {
          organization: "Psychology Society",
          role: "Culture and Arts Head",
          period: "2022–2023",
        },
        {
          organization: "US Embassy Street Law Program",
          role: "Youth Development for Safer Community",
          period: "2019",
        },
      ],
    },
    {
      school: "Brokenshire School of Medicine",
      program: "Medicine",
      period: "2026",
      recognitions: ["APMC Regional Conference 2026 — Debate, Participant"],
      competitions: [],
      leadership: [],
    },
  ],
};

export const PROFESSIONAL_DEVELOPMENT = {
  // Descending order (most recent first).
  internships: [
    {
      role: "Human Resources and Admin Intern",
      organization: "National Power Corporation (Napocor)",
      type: "Internship",
      period: "Jul 2023 – Aug 2023",
      duration: "2 mos",
      location: "Iligan, Northern Mindanao, Philippines",
      mode: "On-site",
      skills: ["English", "HR Recruitment", "+1 skill"],
    },
    {
      role: "Clinical Psychology Intern",
      organization: "Psychhelp Assessments and Psychological Center Co.–Cebu",
      type: "Internship",
      period: "Jun 2023 – Jul 2023",
      duration: "2 mos",
      location: "Cebu, Central Visayas, Philippines",
      mode: "On-site",
      skills: ["English", "Psychological Testing", "+2 skills"],
    },
  ],
  personalExperiences: [
    {
      role: "Assistant Teacher (Psychology)",
      organization: "Mindanao State University – Iligan Institute of Technology",
      type: "Part-time",
      period: "Sep 2023 – Dec 2023",
      duration: "4 mos",
      location: "Iligan, Northern Mindanao, Philippines",
      mode: "On-site",
      skills: ["English", "University Teaching"],
    },
  ],
};

export const CLINICAL_EXPERIENCE = {
  missions: [
    {
      title: "Faith in Action: Medico-Legal Mission",
      date: "May 30, 2026",
      location: "Santo Tomas, Davao del Norte",
      lead: "Bridging healthcare and justice through compassionate community service.",
      description:
        "A community-based initiative that brings together medical professionals, law practitioners, and student volunteers to provide accessible medical and legal services to underserved communities. Through collaborative efforts, the mission seeks to address essential health concerns, provide legal guidance, and promote awareness of fundamental rights and well-being.",
      images: ["/Faith%20in%20Action%201.jpg", "/Faith%20in%20Action%202.jpg", "/Faith%20in%20Action%203.jpg"],
    },
    {
      title: "Pamaskong Handog 2026: Medical Mission & Children's Party",
      date: "December 12, 2026",
      location: "Brgy. Gambudes, Arakan, Cotabato",
      lead: "Sharing the gift of care, compassion, and Christmas joy.",
      description:
        "A community outreach initiative that brings together medical service and holiday giving to create a meaningful experience for families and children in Brgy. Gambudes, Arakan, Cotabato. Through the provision of essential medical services, health education, and children's activities, the initiative seeks to promote community well-being while sharing the spirit of generosity and compassion. Beyond providing healthcare, it serves as a reminder that meaningful service also means bringing hope, connection, and joy to the communities we serve.",
      images: [cot1, cot2],
    },
  ],
};

export const JOURNEY = [
  { when: "Foundation", title: "Preclinical sciences", d: "Anatomy, physiology, biochemistry, pathology — building the vocabulary of disease." },
  { when: "Clinical years", title: "Hospital rotations", d: "Internal medicine, pediatrics, OB-GYN, surgery and more — learning at the bedside." },
  { when: "Research", title: "Inquiry & evidence", d: "Reading studies critically and, increasingly, contributing to them." },
  { when: "Service", title: "Community & leadership", d: "Outreach, student organizations, and volunteer work beyond the classroom." },
];

// Synced from the popup sections above — edit those, and the CV follows.
export const CV_SECTIONS = [
  { id: "education", title: "Education", items: [
    ...ACADEMIC_ACHIEVEMENTS.education.map((e) => [e.program, `${e.school} (${e.period})`] as [string, string]),
  ]},
  { id: "clinical", title: "Clinical experience", items: [
    ...CLINICAL_EXPERIENCE.missions.map((m) => [m.date, `${m.title} — ${m.location}`] as [string, string]),
  ]},
  { id: "research", title: "Research experience", items: [
    ["Publication", RESEARCH_PUBLICATION.title],
    ["Award", RESEARCH_PUBLICATION.award],
    ["Presentations", RESEARCH_PUBLICATION.presentedAt.join(" · ")],
  ]},
  { id: "awards", title: "Awards & honors", items: [
    // Most recent first (Magna Cum Laude on top); competitions and the APMC participation row stay out of the CV.
    ...[...ACADEMIC_ACHIEVEMENTS.education].reverse().flatMap((e) =>
      e.recognitions.length && !e.school.includes("Brokenshire")
        ? [[`${e.school} (${e.period})`, e.recognitions.join(" · ")] as [string, string]]
        : []),
  ]},
  { id: "leadership", title: "Leadership & extracurricular", items: [
    ...ACADEMIC_ACHIEVEMENTS.education.flatMap((e) =>
      e.leadership.map((l) => [l.organization, `${l.role} (${l.period})`] as [string, string])),
  ]},
  { id: "professional", title: "Professional development", items: [
    ...[...PROFESSIONAL_DEVELOPMENT.internships, ...PROFESSIONAL_DEVELOPMENT.personalExperiences].map((p) =>
      [p.role, `${p.organization} · ${p.type} · ${p.period} (${p.duration}) · ${p.location} · ${p.mode} · Skills: ${p.skills.join(" · ")}`] as [string, string]),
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
