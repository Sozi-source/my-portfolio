export type PortfolioTrack = "clinical" | "tech" | "academic" | "healthtech";

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  headline: string;
  subheadlines: string[];
  summary: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  portraitPrimary: string;
  portraits: string[];
  stats: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  track: PortfolioTrack;
  summary: string;
  highlights: string[];
  achievements: string[];
  skills: string[];
  metrics: Array<{
    label: string;
    value: string;
    note?: string;
  }>;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  track: PortfolioTrack;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "EdTech" | "HealthTech" | "Marketplace" | "FinTech & ERP";
  track: PortfolioTrack;
  tagline: string;
  description: string;
  architectureNotes: string[];
  tags: string[];
  scale?: string;
  liveUrl?: string;
  distributionLabel?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  featured?: boolean;
}

export type CredentialCategory =
  | "academic"
  | "professional"
  | "specialization"
  | "pedagogy"
  | "tech"
  | "cpd";

export interface CredentialItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: CredentialCategory;
  subtrack?: string;
  courseCode?: string;
  track: PortfolioTrack;
  description: string;
  skills: string[];
  credentialId?: string;
  featured?: boolean;
  vaultDocId?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  track: PortfolioTrack;
  description: string;
  items: string[];
}

export interface RefereeItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  phone: string;
  email: string;
}

export const PROFILE: ProfileData = {
  name: "Wilfred Osozi",
  firstName: "Wilfred",
  lastName: "Osozi",
  headline: "Clinical Nutritionist, TVET Leader & Software Builder",
  subheadlines: [
    "Clinical Nutritionist & Full-Stack Software Developer",
    "Building practical tools for schools, clinics & businesses",
    "Postgraduate Diploma in Education (PGDE) Scholar",
    "Turning complex operations into clean, reliable software",
  ],
  summary:
    "I combine 9+ years in clinical nutrition and higher education leadership with full-stack software development. From hospital care and academic management to M-Pesa marketplaces and mobile health apps, I build reliable digital products people actually enjoy using.",
  location: "Nairobi, Kenya",
  availability: "Available for Remote & Hybrid Roles",
  email: "osoziw@gmail.com",
  phone: "+254 711 390 861",
  website: "https://wilfred-osozi.vercel.app",
  github: "https://github.com/Sozi-source",
  linkedin: "https://linkedin.com/in/wilfred-osozi",
  portraitPrimary: "/assets/images/profile4.png",
  portraits: [
    "/assets/images/profile4.png",
    "/assets/images/profile1.png",
    "/assets/images/profile3.png",
  ],
  stats: [
    {
      value: "9+",
      label: "Years Impact",
      detail: "Clinical care, academic leadership & software delivery",
    },
    {
      value: "700+",
      label: "Students Mentored",
      detail: "Classroom instruction and Level 4 & 5 hospital rotations",
    },
    {
      value: "300%",
      label: "Dept. Growth",
      detail: "Grew department enrollment from 50 to 200+ students",
    },
    {
      value: "28+",
      label: "Verified Credentials",
      detail: "Clinical licensure, degrees, pedagogy & software",
    },
  ],
};

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "hod-imperial",
    title: "Head of Department — Nutrition & Dietetics",
    company: "Imperial College of Medical & Health Sciences",
    location: "Thika, Kenya",
    period: "2023 – Present",
    type: "Full-time",
    track: "academic",
    summary:
      "Lead departmental strategy, KNDI/CDACC accreditation, faculty mentoring, and blended learning quality.",
    highlights: [
      "Grew department enrollment by 300% (50 to 200+ students)",
      "Led Competency-Based Assessment (CBA) rollout & KNDI accreditation",
      "Expanded blended online learning delivery and clinical placement coordination",
    ],
    achievements: [
      "Provided strategic direction for departmental nutrition programs and 15+ faculty/staff members",
      "Led curriculum review and accreditation compliance aligned with KNDI and CDACC standards",
      "Implemented Competency-Based Assessment (CBA) across all nutrition cohorts",
      "Introduced a Learning Management System (LMS) for blended classroom and online delivery",
      "Strengthened student clinical attachment coordination and academic advising",
      "Grew departmental enrollment from 50 to over 200 students within two years",
    ],
    skills: [
      "Academic Leadership",
      "KNDI Accreditation",
      "Curriculum Development",
      "Competency-Based Assessment",
      "Digital Learning (LMS)",
      "Quality Assurance",
    ],
    metrics: [
      { label: "Student Growth", value: "300%", note: "50 → 200+ students" },
      { label: "Faculty Led", value: "15+", note: "Academic & clinical staff" },
      { label: "Programs", value: "4", note: "KNDI & CDACC aligned" },
    ],
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Software Developer",
    company: "EdTech, HealthTech & Business Platforms",
    location: "Nairobi, Kenya (Remote)",
    period: "2024 – Present",
    type: "Product & Consulting",
    track: "tech",
    summary:
      "Design and launch web and mobile software for schools, healthcare, logistics, and group finance.",
    highlights: [
      "Built timetabling, exam, and attachment portals tailored for Kenyan TVET colleges",
      "Launched marketplace and enterprise apps with M-Pesa & Paystack payments",
      "Created ZuriHealth (mamaTOTO) from clinical nutrition and mobile engineering expertise",
    ],
    achievements: [
      "Designed and launched multi-role web platforms for timetabling, exams, attachment supervision, and enterprise accounting",
      "Integrated mobile money (M-Pesa) and card payments (Paystack) with clear financial tracking and receipts",
      "Built ZuriHealth (mamaTOTO) on Android for maternal nutrition, child growth charts, and immunization reminders",
      "Automated official PDF letters, QR verification links, Excel exports, and AI-assisted study tools",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "React & React Native",
      "PostgreSQL",
      "M-Pesa & Paystack",
      "Python & Django",
      "Cloud Hosting",
      "AI Assistants",
    ],
    metrics: [
      { label: "Live Platforms", value: "7", note: "Web & Mobile" },
      { label: "Core Focus", value: "Real Ops", note: "Schools, Health & Finance" },
      { label: "Payments", value: "M-Pesa", note: "Plus Paystack" },
    ],
  },
  {
    id: "trainer-imperial",
    title: "Nutrition & Dietetics Trainer",
    company: "Imperial College of Medical & Health Sciences",
    location: "Thika, Kenya",
    period: "2023 – Present",
    type: "Full-time",
    track: "academic",
    summary:
      "Deliver clinical nutrition lectures, blended digital coursework, and practical assessments.",
    highlights: [
      "Taught 200+ students across 3 cohorts with 90%+ satisfaction",
      "Created blended digital learning resources and practical evaluations",
      "Mentored students on clinical research and career readiness",
    ],
    achievements: [
      "Delivered theoretical and practical clinical nutrition instruction for 200+ students",
      "Designed and evaluated Competency-Based Assessments across 5 core courses",
      "Packaged digital instructional modules for blended delivery",
      "Mentored cohorts on academic research projects and clinical placement readiness",
    ],
    skills: [
      "Instructional Design",
      "Clinical Training",
      "Digital Content",
      "Student Assessment",
      "Mentorship",
    ],
    metrics: [
      { label: "Students Taught", value: "200+", note: "3 active cohorts" },
      { label: "Satisfaction", value: "90%+", note: "Student evaluations" },
      { label: "Courses", value: "5", note: "Blended delivery" },
    ],
  },
  {
    id: "trainer-kips",
    title: "Nutrition & Dietetics Trainer",
    company: "Kenya Institute of Professional Studies (KIPS)",
    location: "Nairobi, Kenya",
    period: "2018 – 2022",
    type: "Full-time",
    track: "academic",
    summary:
      "Trained 500+ nutrition students and coordinated clinical attachments across Level 4 and Level 5 hospitals.",
    highlights: [
      "Trained 500+ students with an 85%+ national exam pass rate",
      "Pioneered Competency-Based Assessment (CBA) adoption",
      "Coordinated clinical rotations across 5+ Level 4 & 5 hospitals",
    ],
    achievements: [
      "Delivered classroom and practical laboratory training to 500+ nutrition and dietetics students",
      "Pioneered CBA implementation and contributed to institutional curriculum review",
      "Supervised student clinical and industrial attachments in Level 4 and Level 5 hospitals across Murang'a and Kiambu",
      "Maintained an 85%+ student pass rate across four academic years",
    ],
    skills: [
      "Clinical Supervision",
      "CBA Implementation",
      "Curriculum Review",
      "Hospital Rotations",
      "Healthcare Education",
    ],
    metrics: [
      { label: "Students Trained", value: "500+", note: "2018 – 2022" },
      { label: "Pass Rate", value: "85%+", note: "Above national avg" },
      { label: "Partner Hospitals", value: "5+", note: "Level 4 & 5" },
    ],
  },
  {
    id: "clinician-gatundu",
    title: "Clinical Nutritionist",
    company: "Gatundu Level 5 Hospital",
    location: "Kiambu County, Kenya",
    period: "2016 – 2017",
    type: "Full-time",
    track: "clinical",
    summary:
      "Managed therapeutic diet planning, pediatric nutrition assessments, and multidisciplinary patient care.",
    highlights: [
      "Managed therapeutic diets for 200+ inpatient and outpatient cases",
      "Led pediatric nutrition screening and patient counseling",
      "Launched a Kitchen Garden Program as a practical nutrition aid",
    ],
    achievements: [
      "Developed and monitored individualized therapeutic diets for 200+ patients",
      "Conducted nutritional assessments, counseling, and follow-up care in pediatric and medical clinics",
      "Collaborated with multidisciplinary medical teams on inpatient nutrition support",
      "Implemented a Kitchen Garden Program for sustainable community nutrition education",
    ],
    skills: [
      "Medical Nutrition Therapy",
      "Pediatric Nutrition",
      "Therapeutic Diets",
      "Patient Counseling",
      "Community Health",
    ],
    metrics: [
      { label: "Patients Cared", value: "200+", note: "1:1 clinical care" },
      { label: "Outreach Programs", value: "5+", note: "Community health" },
      { label: "Clinics Covered", value: "3", note: "Multidisciplinary" },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "pgde-ouk",
    degree: "Postgraduate Diploma in Education (PGDE)",
    institution: "Open University of Kenya — School of Education",
    location: "Konza Technopolis, Kenya",
    period: "September 2026 – Present",
    grade: "In Progress (2026–2027 Cohort)",
    track: "academic",
    highlights: [
      "Educational Leadership & Policy",
      "Curriculum Development & Implementation",
      "Pedagogy Skills & Classroom Practice",
    ],
    skills: [
      "Leadership & Policy",
      "Curriculum Development & Implementation",
      "Pedagogy Skills",
    ],
  },
  {
    id: "se-alx",
    degree: "ProDev Front-End & Full-Stack Software Engineering",
    institution: "ALX Africa",
    location: "Remote",
    period: "2024 – 2026",
    grade: "Certified Engineering Track",
    track: "tech",
    highlights: [
      "Completed Back-End Web Development, Front-End Web Development, ProDev React/Next.js/TypeScript, and AI Starter tracks",
      "Built full-stack web applications with modern databases and secure APIs",
    ],
    skills: ["React", "Next.js", "TypeScript", "Python", "Django", "PostgreSQL"],
  },
  {
    id: "bsc-egerton",
    degree: "BSc. Food, Nutrition and Dietetics",
    institution: "Egerton University",
    location: "Kenya",
    period: "2021 – 2025",
    grade: "Second Class Honours",
    track: "clinical",
    highlights: [
      "Specialized in clinical nutrition therapy and community health",
      "Completed undergraduate research thesis on nutritional status assessment",
      "Active member of the Nutrition Students Association",
    ],
    skills: ["Clinical Nutrition", "Community Health", "Food Science", "Biostatistics & Research"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "academic-planner",
    title: "Academic Planner",
    category: "EdTech",
    track: "academic",
    tagline: "All-in-one TVET college timetabling, exams & student portal",
    description:
      "Helps TVET colleges schedule classes without clashes, track KNEC exam bookings, and connect admins, lecturers, and students in one portal.",
    architectureNotes: [
      "Automatically builds clash-free timetables across rooms, classes, and lecturers",
      "Handles exam question banks, KNEC registration tracking, and missing-marks follow-up",
      "Exports clean PDF, Word, and Excel reports while guiding students through registration",
    ],
    tags: ["Timetabling", "4 Portals", "Next.js", "PostgreSQL"],
    scale: "4 Portals • Admin, Staff, Trainers & Students",
    liveUrl: "https://academic-timetabler.vercel.app",
    githubUrl: "https://github.com/Sozi-source/academic-timetabler",
    featured: true,
  },
  {
    id: "apa-ms",
    title: "APA~MS Attachments",
    category: "EdTech",
    track: "academic",
    tagline: "Digital student industrial & hospital attachment portal for TVET colleges",
    description:
      "Replaces paper attachment workflows in TVET colleges with instant QR-verified letters, placement tracking, and mobile trainer grading.",
    architectureNotes: [
      "Issues official placement and introduction letters with built-in QR verification codes",
      "Lets field trainers look up assigned students and submit assessment scores from a phone",
      "Gives registrars and quality-assurance teams a live view of every campus cohort",
    ],
    tags: ["QR Letters", "Field Grading", "Cloudflare", "Next.js"],
    scale: "5 Roles • QR-Verified Official Letters",
    liveUrl: "https://attachment-reports.clarix-apps.workers.dev/",
    isPrivateRepo: true,
    featured: true,
  },
  {
    id: "brightpath",
    title: "BrightPath TVET Hub",
    category: "EdTech",
    track: "tech",
    tagline: "Revision marketplace & guided KNEC project studio",
    description:
      "Connects Kenyan TVET students with verified study guides, automated trainer payouts, and guided business-plan writing.",
    architectureNotes: [
      "Supports M-Pesa Till and Paystack payments with automatic revenue sharing for trainers",
      "Guides students step-by-step through KNEC business plans with AI review feedback",
      "Protects paid study materials and exports print-ready Word and PDF documents",
    ],
    tags: ["M-Pesa", "Paystack", "AI Review", "TVET"],
    scale: "Live at tvethub.co.ke • Automated Payouts",
    liveUrl: "https://www.tvethub.co.ke/",
    githubUrl: "https://github.com/Sozi-source/brightpath",
    featured: true,
  },
  {
    id: "taniafrika",
    title: "TaniAfrika",
    category: "Marketplace",
    track: "tech",
    tagline: "Trusted Kenyan marketplace for house moves & deliveries",
    description:
      "Matches customers with vetted drivers for moving and parcel delivery, backed by live route tracking and protected M-Pesa payments.",
    architectureNotes: [
      "Dedicated portals for customers requesting quotes, drivers bidding, and ops admins",
      "Holds customer funds safely until delivery is confirmed before releasing driver payouts",
      "Includes live map tracking, trip analytics, and automated payment reconciliation",
    ],
    tags: ["M-Pesa Escrow", "Live Maps", "3 Portals", "Cloudflare"],
    scale: "Customers, Drivers & Admin • Protected Payments",
    liveUrl: "https://taniafrika.clarix-apps.workers.dev/",
    githubUrl: "https://github.com/Tani-Afrika/TaniAfrika",
    featured: true,
  },
  {
    id: "zurihealth",
    title: "ZuriHealth (mamaTOTO)",
    category: "HealthTech",
    track: "healthtech",
    tagline: "Bilingual child growth, vaccine & nutrition mobile app",
    description:
      "Born from combining clinical nutrition practice with mobile engineering, guiding Kenyan mothers and health workers in English and Kiswahili with WHO growth charts, vaccine reminders, and meal plans.",
    architectureNotes: [
      "Tracks child growth against WHO standards and sends reminders for all 23 Kenya KEPI vaccines",
      "Suggests practical Kenyan family meals and answers maternal questions in English or Kiswahili",
      "Links co-parents to shared child records and exports clean PDF clinic summaries",
    ],
    tags: ["Android App", "WHO Growth", "KEPI Vaccines", "EN / Kiswahili"],
    scale: "Mobile App • Grounded in WHO & Kenya MoH",
    distributionLabel: "Android APK (Expo)",
    isPrivateRepo: true,
    featured: true,
  },
  {
    id: "hems",
    title: "HEMS",
    category: "FinTech & ERP",
    track: "tech",
    tagline: "Multi-business finance, loans & SMS reminder platform",
    description:
      "Helps business owners track cashbooks, loans, M-Pesa collections, and automated SMS payment reminders across multiple branches.",
    architectureNotes: [
      "Tracks daily cashbooks, obligations, and repayments across separate business units",
      "Sends automated SMS reminders for upcoming and overdue schedules",
      "Includes M-Pesa payment tracking and encrypted one-click data backups",
    ],
    tags: ["Cashbooks", "M-Pesa", "SMS Alerts", "Backups"],
    scale: "Multi-Business • Automated SMS & Ledgers",
    liveUrl: "https://hems.clarix-apps.workers.dev",
    githubUrl: "https://github.com/Sozi-source/hems",
  },
  {
    id: "openhand",
    title: "Openhand (BomaPay)",
    category: "FinTech & ERP",
    track: "tech",
    tagline: "Transparent group welfare, harambee & chama contributions",
    description:
      "Replaces messy spreadsheets and screenshots with a clear, auditable contribution record for families, chamas, and community drives.",
    architectureNotes: [
      "Keeps a tamper-proof record of every member contribution and payout",
      "Gives organizers simple privacy controls to publish verified group totals",
      "Designed for Kenyan family welfare, medical funds, weddings, and community projects",
    ],
    tags: ["Group Funds", "Audit Trail", "Next.js", "PostgreSQL"],
    scale: "Community Finance • Verified Group Records",
    githubUrl: "https://github.com/Sozi-source/boma",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "bsc-degree",
    name: "BSc. Foods, Nutrition and Dietetics",
    issuer: "Egerton University",
    date: "2025",
    category: "academic",
    subtrack: "University Degree",
    track: "clinical",
    description:
      "Bachelor's degree specializing in clinical dietetics, therapeutic diets, and community nutrition.",
    skills: ["Clinical Nutrition", "Community Health", "Food Science"],
    credentialId: "B44092",
    featured: true,
    vaultDocId: "cert-degree",
  },
  {
    id: "kndi-license",
    name: "Clinical Nutritionist Practice License",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "2017 – Active",
    category: "professional",
    subtrack: "Statutory Licensure",
    track: "clinical",
    description:
      "Active national license authorizing clinical nutrition and dietetics practice in Kenya.",
    skills: ["Medical Nutrition Therapy", "Patient Care", "Diet Planning"],
    credentialId: "KNDI/LIC/RG6975",
    featured: true,
    vaultDocId: "cert-licence",
  },
  {
    id: "kndi-registration",
    name: "KNDI Certificate of Registration",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "February 2017",
    category: "professional",
    subtrack: "Statutory Registration",
    track: "clinical",
    description:
      "Official statutory registration as a Nutrition and Dietetics practitioner in Kenya.",
    skills: ["Professional Registration", "Nutrition Practice", "Dietetics"],
    credentialId: "G/1919/17",
    featured: true,
    vaultDocId: "cert-kndi-reg",
  },
  {
    id: "kndi-pediatric",
    name: "Pediatric Nutrition Specialist",
    issuer: "KNDI",
    date: "May 2024",
    category: "specialization",
    subtrack: "Clinical Specialization",
    track: "clinical",
    description:
      "Specialized training in infant feeding, complementary nutrition, and pediatric gut health.",
    skills: ["Pediatric Assessment", "Complementary Feeding", "Gut Health"],
    credentialId: "KNDI/PED/2024/13579",
    vaultDocId: "cert-kndi-pediatric",
  },
  {
    id: "unesco-dc1",
    name: "Digital Competency 1 (DC1)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "30 October 2026",
    category: "pedagogy",
    subtrack: "Digital Pedagogy",
    courseCode: "DC1",
    track: "academic",
    description:
      "Foundational educator digital skills for classroom technology and blended learning.",
    skills: ["Digital Pedagogy", "EdTech Integration", "Blended Learning"],
    featured: true,
    vaultDocId: "ped-dc1",
  },
  {
    id: "unesco-dc2",
    name: "Digital Competency 2 (DC2)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "7 November 2026",
    category: "pedagogy",
    subtrack: "Digital Pedagogy",
    courseCode: "DC2",
    track: "academic",
    description:
      "Advanced digital teaching tools, online assessment, and interactive content design.",
    skills: ["Digital Content", "Online Assessment", "Instructional Tech"],
    vaultDocId: "ped-dc2",
  },
  {
    id: "unesco-grp1",
    name: "Gender Responsive Pedagogy 1 (GRP1)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "29 December 2026",
    category: "pedagogy",
    subtrack: "Inclusive Pedagogy",
    courseCode: "GRP1",
    track: "academic",
    description:
      "Inclusive lesson planning and equitable student participation across classrooms.",
    skills: ["Gender-Responsive Pedagogy", "Inclusive Teaching", "Equity"],
    vaultDocId: "ped-grp1",
  },
  {
    id: "unesco-grp2",
    name: "Gender Responsive Pedagogy 2 (GRP2)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "31 December 2026",
    category: "pedagogy",
    subtrack: "Inclusive Pedagogy",
    courseCode: "GRP2",
    track: "academic",
    description:
      "Curriculum review, fair assessment practices, and institutional gender equity.",
    skills: ["Curriculum Equity", "Inclusive Assessment", "Policy Practice"],
    vaultDocId: "ped-grp2",
  },
  {
    id: "unesco-mhpss1",
    name: "Mental Health and Psychosocial Support 1 (MHPSS1)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "23 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS1",
    track: "academic",
    description:
      "Educator mental health literacy, trauma-aware teaching, and student wellbeing.",
    skills: ["MHPSS", "Trauma-Informed Teaching", "Student Support"],
    featured: true,
    vaultDocId: "ped-mhpss1",
  },
  {
    id: "unesco-mhpss2",
    name: "Mental Health and Psychosocial Support 2 (MHPSS2)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "24 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS2",
    track: "academic",
    description:
      "Early warning recognition, peer support, and student referral pathways.",
    skills: ["Psychosocial Care", "Peer Support", "Crisis Identification"],
    vaultDocId: "ped-mhpss2",
  },
  {
    id: "unesco-mhpss3",
    name: "Mental Health and Psychosocial Support 3 (MHPSS3)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "25 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS3",
    track: "academic",
    description:
      "School-wide student resilience systems and educator wellbeing strategies.",
    skills: ["Resilience Systems", "School Wellbeing", "Counseling Liaison"],
    vaultDocId: "ped-mhpss3",
  },
  {
    id: "unesco-tpva",
    name: "Teachers Preventing Violence in Africa (TPVA)",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "27 December 2026",
    category: "pedagogy",
    subtrack: "Safe Schools & Peace",
    courseCode: "TPVA",
    track: "academic",
    description:
      "Peace education, positive discipline, and building safe learning environments.",
    skills: ["Peace Education", "Conflict Resolution", "Safe Learning Spaces"],
    featured: true,
    vaultDocId: "ped-tpva",
  },
  {
    id: "unesco-ltm",
    name: "Leadership & Team Management",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "31 December 2026",
    category: "pedagogy",
    subtrack: "Academic Leadership",
    courseCode: "LTM",
    track: "academic",
    description:
      "Faculty coaching, collaborative decision-making, and institutional governance.",
    skills: ["Team Management", "Academic Governance", "Collaborative Leadership"],
    featured: true,
    vaultDocId: "ped-ltm",
  },
  {
    id: "tveta-qms",
    name: "TVETA Internal Quality Assurance (QMS) Workshop",
    issuer: "Technical and Vocational Education and Training Authority (TVETA)",
    date: "Sep – Oct 2026",
    category: "pedagogy",
    subtrack: "Quality Management (QMS)",
    courseCode: "QMS / IQA",
    track: "academic",
    description:
      "TVETA workshop on Internal Quality Assurance policy, quality audits, QAF standards, and TVET quality indicators.",
    skills: ["Quality Management (QMS)", "Quality Audits", "IQA Policy"],
    credentialId: "TVETA/OR/1563/2026",
    featured: true,
    vaultDocId: "ped-tveta-qms",
  },
  {
    id: "tvet-cba",
    name: "Trainer of Trainers — Competency-Based Assessment (CBA)",
    issuer: "TVET / CDACC",
    date: "2020",
    category: "pedagogy",
    subtrack: "TVET Assessment",
    track: "academic",
    description:
      "Certified assessor and trainer in Competency-Based Assessment for technical colleges.",
    skills: ["CBA", "Curriculum Development", "Assessment Design"],
    credentialId: "TVET/CBA/2020/67890",
    vaultDocId: "cert-cbet",
  },
  {
    id: "tvet-digital",
    name: "Digital Content Development",
    issuer: "TVET / CDACC",
    date: "March 2021",
    category: "pedagogy",
    subtrack: "Instructional Design",
    track: "academic",
    description:
      "Instructional design and digital e-learning materials for blended training.",
    skills: ["Instructional Design", "Digital Content", "E-Learning"],
    credentialId: "TVET/DIG/2021/09876",
    vaultDocId: "cert-tvet-digital",
  },
  {
    id: "alx-backend",
    name: "Back-End Web Development",
    issuer: "ALX Africa",
    date: "March 2026",
    category: "tech",
    subtrack: "Back-End Engineering",
    track: "tech",
    description:
      "4-month software engineering program covering back-end APIs, databases, and server architecture.",
    skills: ["Back-End APIs", "Databases", "Server Architecture"],
    credentialId: "eET9yRBMpY",
    featured: true,
    vaultDocId: "cert-alx-backend",
  },
  {
    id: "cyberiad-ai-llms",
    name: "Introduction to AI and LLMs",
    issuer: "Cyberiad Labs",
    date: "9 October 2026",
    category: "tech",
    subtrack: "AI & LLMs",
    track: "tech",
    description:
      "4-week intensive covering large language models, AI workflows, and applied prompting.",
    skills: ["Large Language Models", "Applied AI", "Prompting"],
    credentialId: "CYB-MMCHZC66V8JS",
    featured: true,
    vaultDocId: "cert-cyberiad-ai",
  },
  {
    id: "avenue-cyber-security",
    name: "Cyber Security Training",
    issuer: "Avenue Healthcare",
    date: "2025",
    category: "tech",
    subtrack: "Cybersecurity",
    track: "tech",
    description:
      "Healthcare information security awareness, data protection, and threat prevention.",
    skills: ["Cybersecurity", "Data Protection", "Security Awareness"],
    vaultDocId: "cert-cyber-security",
  },
  {
    id: "alx-prodev",
    name: "ProDev Frontend Engineering",
    issuer: "ALX Africa",
    date: "October 2025",
    category: "tech",
    subtrack: "Web Engineering",
    track: "tech",
    description:
      "Advanced web interface engineering with React, Next.js, and TypeScript.",
    skills: ["React", "Next.js", "TypeScript"],
    credentialId: "ALX/PRO/2025/77889",
    featured: true,
    vaultDocId: "cert-alx-prodev",
  },
  {
    id: "alx-frontend",
    name: "Front-End Web Development",
    issuer: "ALX Africa",
    date: "April 2025",
    category: "tech",
    subtrack: "Web Foundations",
    track: "tech",
    description:
      "Modern responsive websites built with clean HTML, CSS, and JavaScript.",
    skills: ["HTML/CSS", "JavaScript", "Responsive Design"],
    credentialId: "ALX/FE/2025/44556",
    vaultDocId: "cert-alx-frontend",
  },
  {
    id: "alx-ai",
    name: "AI Starter Kit",
    issuer: "ALX Africa",
    date: "April 2025",
    category: "tech",
    subtrack: "Applied AI",
    track: "tech",
    description:
      "Practical AI workflows, prompting, and productivity tools for modern teams.",
    skills: ["AI Fundamentals", "Prompt Engineering", "AI Tools"],
    credentialId: "ALX/AI/2025/11223",
    vaultDocId: "cert-alx-ai",
  },
  {
    id: "alx-professional",
    name: "Professional Development Skills for the Digital Age",
    issuer: "ALX Africa",
    date: "September 2024",
    category: "tech",
    subtrack: "Remote Collaboration",
    track: "tech",
    description:
      "Communication, problem-solving, and remote teamwork for digital organizations.",
    skills: ["Digital Literacy", "Communication", "Remote Collaboration"],
    credentialId: "ALX/PD/2024/24680",
    vaultDocId: "cert-alx-professional",
  },
  {
    id: "ahaic-2021",
    name: "Africa Health Agenda International Conference (AHAIC 2021)",
    issuer: "Amref / AHAIC",
    date: "March 2021",
    category: "cpd",
    subtrack: "Health Policy",
    track: "clinical",
    description:
      "International conference on African healthcare innovation and nutrition policy.",
    skills: ["Global Health", "Health Policy", "Healthcare Innovation"],
    vaultDocId: "prof-ahaic",
  },
  {
    id: "nutricia-congress",
    name: "Bringing Science to Early Life: Nutricia Scientific Congress",
    issuer: "Danone — One Planet, One Health",
    date: "July 2021",
    category: "cpd",
    subtrack: "Pediatric Science",
    track: "clinical",
    description:
      "Scientific congress on early-life nutrition and pediatric health outcomes.",
    skills: ["Early Life Nutrition", "Pediatric Science", "Clinical Research"],
    vaultDocId: "prof-nutricia",
  },
  {
    id: "perioperative-cpd",
    name: "Peri-operative Nutrition Support",
    issuer: "The Speak Nutrition Society",
    date: "2021",
    category: "cpd",
    subtrack: "Surgical Nutrition",
    track: "clinical",
    description:
      "Clinical nutrition screening and patient feeding support before and after surgery.",
    skills: ["Peri-operative Care", "Clinical Nutrition", "Patient Support"],
    vaultDocId: "prof-perioperative",
  },
  {
    id: "kndi-law",
    name: "Legal Aspects of Nutrition & Dietetics Law in Kenya",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "December 2016",
    category: "cpd",
    subtrack: "Clinical Governance",
    track: "clinical",
    description:
      "Workshop on statutory regulations, ethics, and clinical governance in Kenya.",
    skills: ["Healthcare Law", "Professional Ethics", "Clinical Governance"],
    credentialId: "SN:0223",
    vaultDocId: "prof-kndi-workshop",
  },
  {
    id: "covid-vaccination",
    name: "COVID-19 Vaccination Certificate",
    issuer: "Republic of Kenya — Ministry of Health",
    date: "February 2022",
    category: "cpd",
    subtrack: "Public Health Compliance",
    track: "clinical",
    description:
      "Official Ministry of Health COVID-19 immunization certificate (Janssen Ad26.COV2-S).",
    skills: ["Public Health Compliance", "Clinical Clearance", "Immunization"],
    credentialId: "Batch XE528",
    vaultDocId: "prof-covid",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "tech-stack",
    title: "Software & Digital Products",
    track: "tech",
    description:
      "End-to-end web portals, mobile apps, M-Pesa & Paystack payments, and automated PDF/Excel workflows.",
    items: [
      "Next.js & React",
      "TypeScript & Python",
      "Mobile Apps (React Native)",
      "Databases & Cloud Hosting",
      "M-Pesa & Paystack Payments",
      "PDF, Word & Excel Automation",
      "QR Verification Systems",
      "AI Study & Clinical Assistants",
    ],
  },
  {
    id: "clinical-nutrition",
    title: "Clinical Nutrition & Dietetics",
    track: "clinical",
    description:
      "Evidence-based patient care, pediatric nutrition, therapeutic diet planning, and public health outreach.",
    items: [
      "Medical Nutrition Therapy",
      "Pediatric Nutrition",
      "Therapeutic Diet Planning",
      "Nutritional Assessment",
      "Patient Counseling",
      "Peri-operative Support",
      "Community Health & BCC",
      "KNDI Clinical Standards",
    ],
  },
  {
    id: "academic-leadership",
    title: "Academic Leadership & Pedagogy",
    track: "academic",
    description:
      "Growing academic departments, PGDE-grounded teaching, inclusive safe classrooms, and blended learning.",
    items: [
      "Departmental Strategy & Governance",
      "KNDI & CDACC Accreditation",
      "Competency-Based Assessment",
      "Curriculum Design & Policy",
      "Digital Pedagogy & LMS",
      "Gender-Responsive Pedagogy",
      "Psychosocial Support (MHPSS)",
      "Safe Schools & Violence Prevention",
      "Team Management & Mentorship",
      "Quality Management (QMS & Audits)",
    ],
  },
];

// Kept for private CV Studio only — never rendered on public routes
export const PRIVATE_REFEREES: RefereeItem[] = [
  {
    id: "ref-gabriella",
    name: "Mrs. Gabriella Waithera",
    role: "Clinical Nutritionist",
    organization: "Gatundu Level 5 Hospital",
    phone: "+254 721 760529",
    email: "gabriella.muthoni@gmail.com",
  },
  {
    id: "ref-peter",
    name: "Mr. Peter Njuguna",
    role: "Head of Nutrition Department",
    organization: "Imperial College of Medical & Health Sciences, Thika",
    phone: "+254 717 901 388",
    email: "petermutanga@gmail.com",
  },
  {
    id: "ref-maureen",
    name: "Dr. Maureen Jepkorir Cheserek",
    role: "Lecturer, Human Nutrition",
    organization: "Egerton University",
    phone: "+254 701 885 509",
    email: "mcheserek@egerton.ac.ke",
  },
];
