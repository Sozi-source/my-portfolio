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
  category: "HealthTech" | "Full Stack" | "Frontend";
  track: PortfolioTrack;
  tagline: string;
  description: string;
  architectureNotes: string[];
  tags: string[];
  liveUrl: string;
  githubUrl: string;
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
  previewImagePath?: string;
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
  headline: "Clinical Nutritionist, TVET Leader & Full-Stack Developer",
  subheadlines: [
    "Clinical Nutritionist & Full-Stack Software Engineer",
    "Building evidence-led HealthTech & EdTech platforms",
    "Postgraduate Diploma in Education (PGDE) Scholar",
    "Shipping Next.js, TypeScript, Django & AI-assisted tools",
  ],
  summary:
    "Dual-specialist practitioner combining 9+ years in clinical nutrition, medical training, and academic leadership with modern full-stack software engineering (React, Next.js, TypeScript, Django, PostgreSQL). Currently pursuing a Postgraduate Diploma in Education (PGDE) at the Open University of Kenya while advancing inclusive digital pedagogy and health-tech systems.",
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
      detail: "Clinical care, TVET leadership & software delivery",
    },
    {
      value: "700+",
      label: "Students Mentored",
      detail: "Trained across Level 4/5 hospital rotations & classrooms",
    },
    {
      value: "300%",
      label: "Dept. Growth",
      detail: "Scaled department enrollment from 50 to 200+ students",
    },
    {
      value: "24+",
      label: "Verified Credentials",
      detail: "KNDI, BSc, PGDE (OUK), UNESCO IICBA, TVET & ALX",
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
      "Lead departmental strategy, KNDI/CDACC accreditation, faculty mentoring, and digital LMS modernization.",
    highlights: [
      "Scaled department enrollment by 300% (50 to 200+ students)",
      "Led Competency-Based Assessment (CBA) rollout & KNDI accreditation",
      "Integrated LMS workflows and automated student documentation",
    ],
    achievements: [
      "Provided strategic direction for departmental nutrition programs and 15+ faculty/staff members",
      "Led curriculum review and accreditation compliance aligned with KNDI and CDACC standards",
      "Implemented Competency-Based Assessment (CBA) methodologies across all nutrition cohorts",
      "Integrated Learning Management System (LMS) and packaged digital learning content for blended delivery",
      "Automated student attachment letter and PDF documentation using low-code workflows",
      "Grew departmental enrollment from 50 to over 200 students within two years",
    ],
    skills: [
      "Academic Leadership",
      "KNDI Accreditation",
      "Curriculum Development",
      "Competency-Based Assessment",
      "LMS Integration",
      "Workflow Automation",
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
    company: "Freelance & HealthTech Product Engineering",
    location: "Remote",
    period: "2024 – Present",
    type: "Freelance / Consulting",
    track: "tech",
    summary:
      "Design and ship production web applications with Next.js, React, TypeScript, Django REST Framework, and PostgreSQL.",
    highlights: [
      "Architected AfyaConnect patient-provider healthcare platform",
      "Built full-stack React/Next.js + Django REST + PostgreSQL apps",
      "Applied AI prompting & document automation to clinical/academic workflows",
    ],
    achievements: [
      "Built responsive, accessible web applications using React, Next.js App Router, TypeScript, and Tailwind CSS",
      "Designed RESTful APIs and relational schemas with Python, Django REST Framework, and PostgreSQL",
      "Created AfyaConnect connecting patients with medical providers via real-time consultations and scheduling",
      "Built automated PDF generation pipelines and AI-assisted healthcare/education tools",
    ],
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Django REST Framework",
      "PostgreSQL",
      "Tailwind CSS",
      "REST APIs",
      "AI Integration",
    ],
    metrics: [
      { label: "Shipped Projects", value: "15+", note: "Web & API builds" },
      { label: "Core Stack", value: "Next + Django", note: "TypeScript & Python" },
      { label: "Focus", value: "HealthTech", note: "Clinical & EdTech UX" },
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
      "Deliver clinical nutrition lectures, blended digital coursework, and Competency-Based Assessments.",
    highlights: [
      "Taught 200+ students across 3 cohorts with 90%+ satisfaction",
      "Created blended LMS learning resources and practical evaluations",
      "Mentored students on clinical research and career readiness",
    ],
    achievements: [
      "Delivered theoretical and practical clinical nutrition instruction for 200+ students",
      "Designed and evaluated Competency-Based Assessments across 5 core courses",
      "Packaged digital instructional modules inside the institutional LMS",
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
      "Led pediatric nutrition screening and nutrition counseling",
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
      "Educational Leadership, Policy Analysis & Organizational Decision-Making",
      "Curriculum Development & Implementation and Learning Theories",
      "Designing Multimedia Technology & Instructional Message Design",
      "Psychological Issues, History, Sociology & Philosophy of Education",
    ],
    skills: [
      "Educational Leadership",
      "Curriculum Design",
      "Instructional Multimedia",
      "Educational Psychology",
      "Education Policy",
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
      "Completed Front-End Web Development, ProDev React/Next.js/TypeScript, and AI Starter tracks",
      "Built full-stack web applications backed by Django, REST APIs, and PostgreSQL",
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
    id: "afyaconnect",
    title: "AfyaConnect",
    category: "HealthTech",
    track: "healthtech",
    tagline: "Patient-to-provider digital healthcare & consultation platform",
    description:
      "A healthcare platform connecting patients with licensed medical providers, featuring smart appointment scheduling, provider matching, and real-time WebSocket consultations.",
    architectureNotes: [
      "Django REST Framework API with PostgreSQL relational modeling for patients, clinicians, and appointments",
      "Real-time consultation messaging powered by WebSockets",
      "Responsive React client focused on accessible clinical workflows",
    ],
    tags: ["Django", "React", "PostgreSQL", "WebSockets"],
    liveUrl: "https://afyaconnect-bm8i.vercel.app/",
    githubUrl: "https://github.com/Sozi-source/afyaconnect",
    featured: true,
  },
  {
    id: "eduka",
    title: "E-Duka Commerce Platform",
    category: "Full Stack",
    track: "tech",
    tagline: "Full-stack storefront with cart state, catalog filtering & checkout",
    description:
      "End-to-end e-commerce web application with product discovery, persistent cart management, order workflows, and payment integration.",
    architectureNotes: [
      "Structured product catalog and order endpoints with Django & PostgreSQL",
      "Predictable client state management using Redux",
      "Responsive product grid and checkout UX",
    ],
    tags: ["Django", "React", "PostgreSQL", "Redux"],
    liveUrl: "https://e-duka-three.vercel.app/",
    githubUrl: "https://github.com/Sozi-source/e-shop",
    featured: true,
  },
  {
    id: "weather-app",
    title: "Weather Forecast Studio",
    category: "Frontend",
    track: "tech",
    tagline: "Live conditions & 5-day meteorological outlook",
    description:
      "Clean weather dashboard offering real-time conditions, 5-day forecasts, and instant city lookup powered by external weather APIs.",
    architectureNotes: [
      "Asynchronous API fetching with clean loading and error states",
      "Tailwind CSS responsive layout tuned for mobile quick-checks",
    ],
    tags: ["React", "REST API", "Tailwind CSS"],
    liveUrl: "https://weather-one-lilac-34.vercel.app/",
    githubUrl: "https://github.com/Sozi-source/weather",
  },
  {
    id: "hotel-booking",
    title: "Stays & Hotel Booking",
    category: "Frontend",
    track: "tech",
    tagline: "Property discovery, date range filtering & stay reviews",
    description:
      "Hospitality reservation interface featuring search filters, date selection, property detail views, and guest reviews.",
    architectureNotes: [
      "Context API state sharing across filter bars, calendars, and stay cards",
      "Responsive grid and booking summary layout",
    ],
    tags: ["React", "Context API", "Tailwind CSS"],
    liveUrl: "https://airbnb-clone-three-dusky.vercel.app/",
    githubUrl: "https://github.com/Sozi-source/airbnb-clone",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  // Academic & Clinical Licensure
  {
    id: "bsc-degree",
    name: "BSc. Foods, Nutrition and Dietetics",
    issuer: "Egerton University",
    date: "2025",
    category: "academic",
    subtrack: "University Degree",
    track: "clinical",
    description:
      "Bachelor's degree in Foods, Nutrition and Dietetics with specialization in clinical nutrition and community health.",
    skills: ["Clinical Nutrition", "Community Health", "Food Science"],
    credentialId: "B44092",
    featured: true,
    previewImagePath: "/assets/previews/certificates/degree-cert.webp",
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
      "Professional licensure authorizing clinical nutrition and dietetics practice in Kenya with ongoing annual CPD compliance.",
    skills: ["Medical Nutrition Therapy", "Patient Care", "Diet Planning"],
    credentialId: "KNDI/LIC/RG6975",
    featured: true,
    previewImagePath: "/assets/previews/certificates/licence.webp",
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
      "Official statutory registration as a Nutrition and Dietetics professional with the Kenya Nutrition and Dietetics Institute.",
    skills: ["Professional Registration", "Nutrition Practice", "Dietetics"],
    credentialId: "G/1919/17",
    featured: true,
    previewImagePath: "/assets/previews/certificates/kndi-reg.webp",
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
      "Specialized clinical training in pediatric nutrition, early-life feeding, complementary nutrition, and gut health.",
    skills: ["Pediatric Assessment", "Complementary Feeding", "Gut Health"],
    credentialId: "KNDI/PED/2024/13579",
    previewImagePath: "/assets/previews/certificates/kndi-pediatric.webp",
    vaultDocId: "cert-kndi-pediatric",
  },

  // Pedagogy, Inclusive Education & Leadership (UNESCO IICBA / PAU + TVET)
  {
    id: "unesco-dc1",
    name: "Digital Competency 1 (DC1)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "30 October 2026",
    category: "pedagogy",
    subtrack: "Digital Pedagogy",
    courseCode: "DC1",
    track: "academic",
    description:
      "UNESCO IICBA & Pan African University certification in foundational educator digital competencies, classroom technology integration, and e-learning facilitation.",
    skills: ["Digital Pedagogy", "EdTech Integration", "Blended Learning"],
    featured: true,
    vaultDocId: "ped-dc1",
  },
  {
    id: "unesco-dc2",
    name: "Digital Competency 2 (DC2)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "7 November 2026",
    category: "pedagogy",
    subtrack: "Digital Pedagogy",
    courseCode: "DC2",
    track: "academic",
    description:
      "Advanced educator digital competency module covering digital content design, online assessment, and collaborative learning ecosystems.",
    skills: ["Digital Content", "Online Assessment", "Instructional Tech"],
    vaultDocId: "ped-dc2",
  },
  {
    id: "unesco-grp1",
    name: "Gender Responsive Pedagogy 1 (GRP1)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "29 December 2026",
    category: "pedagogy",
    subtrack: "Inclusive Pedagogy",
    courseCode: "GRP1",
    track: "academic",
    description:
      "Training on gender-responsive lesson planning, classroom management, and equitable student participation across higher and technical education.",
    skills: ["Gender-Responsive Pedagogy", "Inclusive Teaching", "Equity"],
    vaultDocId: "ped-grp1",
  },
  {
    id: "unesco-grp2",
    name: "Gender Responsive Pedagogy 2 (GRP2)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "31 December 2026",
    category: "pedagogy",
    subtrack: "Inclusive Pedagogy",
    courseCode: "GRP2",
    track: "academic",
    description:
      "Applied gender-responsive pedagogy covering curriculum review, bias-free assessment, and institutional gender mainstreaming.",
    skills: ["Curriculum Equity", "Inclusive Assessment", "Policy Practice"],
    vaultDocId: "ped-grp2",
  },
  {
    id: "unesco-mhpss1",
    name: "Mental Health and Psychosocial Support 1 (MHPSS1)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "23 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS1",
    track: "academic",
    description:
      "Foundations of educator-led mental health literacy, trauma-informed classroom awareness, and student psychosocial wellbeing.",
    skills: ["MHPSS", "Trauma-Informed Teaching", "Student Support"],
    featured: true,
    vaultDocId: "ped-mhpss1",
  },
  {
    id: "unesco-mhpss2",
    name: "Mental Health and Psychosocial Support 2 (MHPSS2)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "24 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS2",
    track: "academic",
    description:
      "Intermediate psychosocial support strategies, early warning recognition, and supportive referral pathways in educational institutions.",
    skills: ["Psychosocial Care", "Peer Support", "Crisis Identification"],
    vaultDocId: "ped-mhpss2",
  },
  {
    id: "unesco-mhpss3",
    name: "Mental Health and Psychosocial Support 3 (MHPSS3)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "25 December 2026",
    category: "pedagogy",
    subtrack: "Student Wellbeing",
    courseCode: "MHPSS3",
    track: "academic",
    description:
      "Advanced school-wide MHPSS implementation, educator self-care, and resilience-building systems for learning communities.",
    skills: ["Resilience Systems", "School Wellbeing", "Counseling Liaison"],
    vaultDocId: "ped-mhpss3",
  },
  {
    id: "unesco-tpva",
    name: "Teachers Preventing Violence in Africa (TPVA)",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "27 December 2026",
    category: "pedagogy",
    subtrack: "Safe Schools & Peace",
    courseCode: "TPVA",
    track: "academic",
    description:
      "UNESCO IICBA training on peace education, non-violent classroom discipline, conflict resolution, and safe school environments.",
    skills: ["Peace Education", "Conflict Resolution", "Safe Learning Spaces"],
    featured: true,
    vaultDocId: "ped-tpva",
  },
  {
    id: "unesco-ltm",
    name: "Leadership & Team Management",
    issuer: "UNESCO IICBA • Pan African University (PAU)",
    date: "31 December 2026",
    category: "pedagogy",
    subtrack: "Academic Leadership",
    courseCode: "LTM",
    track: "academic",
    description:
      "Executive leadership training covering team alignment, collaborative decision-making, faculty coaching, and institutional governance.",
    skills: ["Team Management", "Academic Governance", "Collaborative Leadership"],
    featured: true,
    vaultDocId: "ped-ltm",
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
      "Certified assessor and trainer in Competency-Based Assessment methodologies for Kenyan technical education.",
    skills: ["CBA", "Curriculum Development", "Assessment Design"],
    credentialId: "TVET/CBA/2020/67890",
    previewImagePath: "/assets/previews/certificates/cbet-training.webp",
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
      "Instructional design and digital e-learning content packaging for blended technical and health sciences education.",
    skills: ["Instructional Design", "Digital Content", "E-Learning"],
    credentialId: "TVET/DIG/2021/09876",
    previewImagePath: "/assets/previews/certificates/tvet-digital.webp",
    vaultDocId: "cert-tvet-digital",
  },

  // Software Engineering & AI
  {
    id: "alx-prodev",
    name: "ProDev Frontend Engineering",
    issuer: "ALX Africa",
    date: "October 2025",
    category: "tech",
    subtrack: "Frontend Architecture",
    track: "tech",
    description:
      "Advanced frontend software engineering certification covering React, Next.js, TypeScript, and scalable UI architecture.",
    skills: ["React", "Next.js", "TypeScript"],
    credentialId: "ALX/PRO/2025/77889",
    featured: true,
    previewImagePath: "/assets/previews/certificates/alx-prodev.webp",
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
      "Comprehensive front-end web engineering covering semantic HTML, modern CSS, JavaScript, and responsive web design.",
    skills: ["HTML/CSS", "JavaScript", "Responsive Design"],
    credentialId: "ALX/FE/2025/44556",
    previewImagePath: "/assets/previews/certificates/alx-frontend.webp",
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
      "Applied training in artificial intelligence workflows, prompt engineering, and AI productivity tools.",
    skills: ["AI Fundamentals", "Prompt Engineering", "AI Tools"],
    credentialId: "ALX/AI/2025/11223",
    previewImagePath: "/assets/previews/certificates/alx-ai.webp",
    vaultDocId: "cert-alx-ai",
  },
  {
    id: "alx-professional",
    name: "Professional Development Skills for the Digital Age",
    issuer: "ALX Africa",
    date: "September 2024",
    category: "tech",
    subtrack: "Engineering Collaboration",
    track: "tech",
    description:
      "Professional communication, remote collaboration, and agile workplace skills for distributed engineering teams.",
    skills: ["Digital Literacy", "Communication", "Remote Collaboration"],
    credentialId: "ALX/PD/2024/24680",
    previewImagePath: "/assets/previews/certificates/alx-professional.webp",
    vaultDocId: "cert-alx-professional",
  },

  // Clinical Conferences & CPD
  {
    id: "ahaic-2021",
    name: "Africa Health Agenda International Conference (AHAIC 2021)",
    issuer: "Amref / AHAIC",
    date: "March 2021",
    category: "cpd",
    subtrack: "Health Policy",
    track: "clinical",
    description:
      "International conference focusing on African health agendas, healthcare innovation, and nutrition policy.",
    skills: ["Global Health", "Health Policy", "Healthcare Innovation"],
    previewImagePath: "/assets/previews/professional/ahaic-2021.webp",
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
      "CPD scientific congress on early-life nutrition and evidence-based pediatric health interventions.",
    skills: ["Early Life Nutrition", "Pediatric Science", "Clinical Research"],
    previewImagePath: "/assets/previews/professional/nutricia-congress.webp",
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
      "Clinical CPD training on nutritional screening and feeding protocols before and after surgical interventions.",
    skills: ["Peri-operative Care", "Clinical Nutrition", "Patient Support"],
    previewImagePath: "/assets/previews/professional/perioperative-cpd.webp",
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
      "Workshop on statutory regulations, core competencies, professional ethics, and clinical governance in Kenya.",
    skills: ["Healthcare Law", "Professional Ethics", "Clinical Governance"],
    credentialId: "SN:0223",
    previewImagePath: "/assets/previews/professional/kndi-workshop.webp",
    vaultDocId: "prof-kndi-workshop",
  },
  {
    id: "covid-cpd",
    name: "COVID-19 Clinical Nutrition & Response CPD",
    issuer: "Continuing Professional Development",
    date: "2020 – 2021",
    category: "cpd",
    subtrack: "Public Health",
    track: "clinical",
    description:
      "Continuing professional development training on infection prevention and nutritional management during COVID-19.",
    skills: ["Infectious Disease Nutrition", "Public Health", "Clinical Protocols"],
    previewImagePath: "/assets/previews/professional/covid.webp",
    vaultDocId: "prof-covid",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "tech-stack",
    title: "Full-Stack Engineering",
    track: "tech",
    description: "Modern web interfaces, type-safe APIs, relational databases, and automation.",
    items: [
      "React & Next.js",
      "TypeScript & JavaScript",
      "Tailwind CSS",
      "Python & Django",
      "Django REST Framework",
      "PostgreSQL & MongoDB",
      "WebSockets & REST APIs",
      "Git, Docker & Vercel",
      "AI Workflow Integration",
    ],
  },
  {
    id: "clinical-nutrition",
    title: "Clinical Nutrition & Dietetics",
    track: "clinical",
    description: "Evidence-based patient care, pediatric assessment, and public health nutrition.",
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
    title: "Academic Leadership, Pedagogy & EdTech",
    track: "academic",
    description:
      "Scaling departments, PGDE-grounded pedagogy, inclusive & safe classrooms, and blended LMS delivery.",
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
