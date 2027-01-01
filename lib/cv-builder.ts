import {
  CREDENTIALS,
  EDUCATION,
  PRIVATE_REFEREES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";

export type CVTemplateId = "executive-ats" | "editorial-split" | "dual-bento";
export type CVPresetId =
  | "dual-healthtech"
  | "fullstack-dev"
  | "clinical-nutrition"
  | "tvet-leader";
export type CVDensity = "compact" | "balanced" | "spacious";

export interface CVDocumentConfig {
  presetId: CVPresetId;
  templateId: CVTemplateId;
  accentHex: string;
  density: CVDensity;
  fullName: string;
  targetTitle: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  summary: string;
  selectedExperienceIds: string[];
  selectedEducationIds: string[];
  selectedProjectIds: string[];
  selectedCredentialIds: string[];
  selectedSkillGroupIds: string[];
  selectedSkills: string[];
  selectedRefereeIds: string[];
  showProjects: boolean;
  showCredentials: boolean;
  showReferees: boolean;
  showMetrics: boolean;
}

export interface CVPresetMeta {
  id: CVPresetId;
  label: string;
  badge: string;
  description: string;
  config: CVDocumentConfig;
}

function skillsForGroups(groupIds: string[]): string[] {
  return SKILL_GROUPS.filter((g) => groupIds.includes(g.id)).flatMap(
    (g) => g.items
  );
}

export function resolveGroupSkills(
  groupId: string,
  allGroupItems: string[],
  selectedSkills?: string[]
): string[] {
  if (!selectedSkills || selectedSkills.length === 0) {
    return allGroupItems;
  }
  const matched = allGroupItems.filter((item) => selectedSkills.includes(item));
  // Preserve any custom skills added under a group tag if needed
  return matched;
}

const BASE_CONTACT = {
  fullName: PROFILE.name,
  location: PROFILE.location,
  email: PROFILE.email,
  phone: PROFILE.phone,
  website: PROFILE.website,
  github: "github.com/Sozi-source",
  linkedin: "linkedin.com/in/wilfred-osozi",
};

export const CV_PRESETS: CVPresetMeta[] = [
  {
    id: "dual-healthtech",
    label: "Dual HealthTech Specialist",
    badge: "Balanced",
    description:
      "Unifies Clinical Nutrition authority, TVET leadership, and Full-Stack engineering.",
    config: {
      ...BASE_CONTACT,
      presetId: "dual-healthtech",
      templateId: "dual-bento",
      accentHex: "#0d9488",
      density: "balanced",
      targetTitle: "Clinical Nutritionist & Full-Stack Software Developer",
      summary:
        "Dual-specialist Clinical Nutritionist and Full-Stack & Systems Engineer with 9+ years across clinical dietetics, academic leadership, and production software systems (Next.js, TypeScript, React Native, PostgreSQL/Supabase, Cloudflare Workers). Proven record scaling healthcare education programs by 300% and shipping institutional ERPs, M-Pesa/Paystack platforms, and ZuriHealth (mamaTOTO).",
      selectedExperienceIds: [
        "hod-imperial",
        "fullstack-dev",
        "trainer-kips",
        "clinician-gatundu",
      ],
      selectedEducationIds: ["pgde-ouk", "bsc-egerton", "se-alx"],
      selectedProjectIds: [
        "academic-planner",
        "apa-ms",
        "brightpath",
        "zurihealth",
      ],
      selectedCredentialIds: [
        "bsc-degree",
        "kndi-license",
        "cyberiad-ai-llms",
        "alx-backend",
        "alx-prodev",
        "avenue-cyber-security",
        "tveta-qms",
        "unesco-dc1",
        "unesco-ltm",
        "tvet-cba",
      ],
      selectedSkillGroupIds: [
        "tech-stack",
        "clinical-nutrition",
        "academic-leadership",
      ],
      selectedSkills: skillsForGroups([
        "tech-stack",
        "clinical-nutrition",
        "academic-leadership",
      ]),
      selectedRefereeIds: ["ref-gabriella", "ref-peter", "ref-maureen"],
      showProjects: true,
      showCredentials: true,
      showReferees: true,
      showMetrics: true,
    },
  },
  {
    id: "fullstack-dev",
    label: "Full-Stack Software Engineer",
    badge: "Tech ATS",
    description:
      "Strictly focused on software engineering, React, Next.js, Django, APIs, and shipped web apps.",
    config: {
      ...BASE_CONTACT,
      presetId: "fullstack-dev",
      templateId: "executive-ats",
      accentHex: "#1d4ed8",
      density: "balanced",
      targetTitle: "Full-Stack Software Developer (Next.js • TypeScript • Django)",
      summary:
        "Full-Stack Software Engineer building fast, accessible web applications and RESTful backends with React, Next.js, TypeScript, Python/Django, and PostgreSQL. Experienced in real-time WebSockets, automated PDF generation pipelines, LMS integrations, and AI-assisted workflows.",
      selectedExperienceIds: ["fullstack-dev", "hod-imperial"],
      selectedEducationIds: ["se-alx", "bsc-egerton"],
      selectedProjectIds: [
        "academic-planner",
        "apa-ms",
        "brightpath",
        "taniafrika",
        "zurihealth",
        "hems",
        "openhand",
      ],
      selectedCredentialIds: [
        "alx-backend",
        "cyberiad-ai-llms",
        "alx-prodev",
        "alx-frontend",
        "alx-ai",
        "avenue-cyber-security",
        "alx-professional",
        "tvet-digital",
      ],
      selectedSkillGroupIds: ["tech-stack"],
      selectedSkills: skillsForGroups(["tech-stack"]),
      selectedRefereeIds: ["ref-peter", "ref-maureen"],
      showProjects: true,
      showCredentials: true,
      showReferees: false,
      showMetrics: true,
    },
  },
  {
    id: "clinical-nutrition",
    label: "Clinical Nutritionist & Dietitian",
    badge: "Clinical",
    description:
      "Dedicated to clinical dietetics, therapeutic diets, KNDI licensure, and pediatric care.",
    config: {
      ...BASE_CONTACT,
      presetId: "clinical-nutrition",
      templateId: "editorial-split",
      accentHex: "#0f766e",
      density: "balanced",
      targetTitle: "Licensed Clinical Nutritionist & Pediatric Dietetics Specialist",
      summary:
        "KNDI-licensed Clinical Nutritionist (Reg. G/1919/17) with 9+ years of experience in therapeutic diet planning, pediatric nutrition assessment, hospital clinical rotation supervision, and community nutrition programming across Level 4 and Level 5 healthcare facilities in Kenya.",
      selectedExperienceIds: [
        "clinician-gatundu",
        "hod-imperial",
        "trainer-kips",
      ],
      selectedEducationIds: ["bsc-egerton"],
      selectedProjectIds: [],
      selectedCredentialIds: [
        "kndi-license",
        "kndi-registration",
        "bsc-degree",
        "kndi-pediatric",
        "perioperative-cpd",
        "nutricia-congress",
      ],
      selectedSkillGroupIds: ["clinical-nutrition"],
      selectedSkills: skillsForGroups(["clinical-nutrition"]),
      selectedRefereeIds: ["ref-gabriella", "ref-peter", "ref-maureen"],
      showProjects: false,
      showCredentials: true,
      showReferees: true,
      showMetrics: true,
    },
  },
  {
    id: "tvet-leader",
    label: "TVET Academic Leader & HOD",
    badge: "Academic",
    description:
      "Focused on Head of Department leadership, CDACC/CBA assessment, accreditation, and teaching.",
    config: {
      ...BASE_CONTACT,
      presetId: "tvet-leader",
      templateId: "editorial-split",
      accentHex: "#0f172a",
      density: "spacious",
      targetTitle: "Head of Department & Certified TVET/CDACC Nutrition Trainer",
      summary:
        "Results-focused Head of Department and TVET/CDACC-certified Competency-Based Assessment (CBA) Trainer with 700+ students mentored, 85–90% pass and satisfaction outcomes, and proven success scaling departmental enrollment by 300% while integrating modern LMS and digital content.",
      selectedExperienceIds: [
        "hod-imperial",
        "trainer-imperial",
        "trainer-kips",
        "clinician-gatundu",
      ],
      selectedEducationIds: ["pgde-ouk", "bsc-egerton"],
      selectedProjectIds: [],
      selectedCredentialIds: [
        "bsc-degree",
        "tveta-qms",
        "tvet-cba",
        "tvet-digital",
        "unesco-dc1",
        "unesco-dc2",
        "unesco-grp1",
        "unesco-mhpss1",
        "unesco-tpva",
        "unesco-ltm",
        "kndi-license",
      ],
      selectedSkillGroupIds: ["academic-leadership", "clinical-nutrition"],
      selectedSkills: skillsForGroups([
        "academic-leadership",
        "clinical-nutrition",
      ]),
      selectedRefereeIds: ["ref-peter", "ref-maureen", "ref-gabriella"],
      showProjects: false,
      showCredentials: true,
      showReferees: true,
      showMetrics: true,
    },
  },
];

export function getPresetConfig(presetId: CVPresetId): CVDocumentConfig {
  const found = CV_PRESETS.find((p) => p.id === presetId) ?? CV_PRESETS[0];
  return structuredClone(found.config);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function generateStandaloneCVHtml(config: CVDocumentConfig): string {
  const experiences = WORK_EXPERIENCE.filter((item) =>
    config.selectedExperienceIds.includes(item.id)
  );
  const education = EDUCATION.filter((item) =>
    config.selectedEducationIds.includes(item.id)
  );
  const projects = PROJECTS.filter((item) =>
    config.selectedProjectIds.includes(item.id)
  );
  const credentials = CREDENTIALS.filter((item) =>
    config.selectedCredentialIds.includes(item.id)
  );
  const skillGroups = SKILL_GROUPS.filter((item) =>
    config.selectedSkillGroupIds.includes(item.id)
  )
    .map((grp) => ({
      ...grp,
      items: resolveGroupSkills(grp.id, grp.items, config.selectedSkills),
    }))
    .filter((grp) => grp.items.length > 0);

  const referees = PRIVATE_REFEREES.filter((item) =>
    config.selectedRefereeIds.includes(item.id)
  );

  const fontSize =
    config.density === "compact"
      ? "13px"
      : config.density === "spacious"
      ? "15px"
      : "14px";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(config.fullName)} — ${escapeHtml(config.targetTitle)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #0f172a;
      background: #f8fafc;
      font-size: ${fontSize};
      line-height: 1.55;
      padding: 24px;
    }
    .sheet {
      max-width: 860px;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px 44px;
      border-top: 6px solid ${escapeHtml(config.accentHex)};
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
    }
    header { border-bottom: 1px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 20px; }
    h1 { font-size: 28px; font-weight: 700; letter-spacing: -0.02em; color: #0f172a; }
    .role { font-size: 15px; font-weight: 600; color: ${escapeHtml(config.accentHex)}; margin-top: 4px; }
    .meta { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 10px; font-size: 12.5px; color: #475569; }
    section { margin-bottom: 20px; break-inside: avoid; }
    h2 {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: ${escapeHtml(config.accentHex)};
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 5px;
      margin-bottom: 10px;
    }
    .entry { margin-bottom: 14px; break-inside: avoid; }
    .entry-head { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
    .entry-title { font-weight: 700; font-size: 14.5px; }
    .entry-date { font-size: 12px; color: #64748b; white-space: nowrap; }
    .entry-sub { font-size: 13px; color: #475569; font-weight: 500; margin-bottom: 5px; }
    ul { padding-left: 18px; }
    li { margin-bottom: 3px; color: #334155; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .pill { display: inline-block; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 999px; padding: 2px 9px; font-size: 11.5px; margin: 2px 4px 2px 0; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .sheet { box-shadow: none; padding: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <article class="sheet">
    <header>
      <h1>${escapeHtml(config.fullName)}</h1>
      <div class="role">${escapeHtml(config.targetTitle)}</div>
      <div class="meta">
        <span>${escapeHtml(config.location)}</span>
        <span>${escapeHtml(config.email)}</span>
        <span>${escapeHtml(config.phone)}</span>
        <span>${escapeHtml(config.website)}</span>
        <span>${escapeHtml(config.github)}</span>
      </div>
    </header>

    <section>
      <h2>Professional Summary</h2>
      <p>${escapeHtml(config.summary)}</p>
    </section>

    <section>
      <h2>Experience</h2>
      ${experiences
        .map(
          (exp) => `<div class="entry">
            <div class="entry-head">
              <div class="entry-title">${escapeHtml(exp.title)}</div>
              <div class="entry-date">${escapeHtml(exp.period)}</div>
            </div>
            <div class="entry-sub">${escapeHtml(exp.company)} • ${escapeHtml(exp.location)}</div>
            <ul>${exp.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
          </div>`
        )
        .join("")}
    </section>

    ${
      config.showProjects && projects.length > 0
        ? `<section>
      <h2>Selected Engineering Projects</h2>
      <div class="grid-2">
        ${projects
          .map(
            (proj) => `<div class="entry">
              <div class="entry-title">${escapeHtml(proj.title)}</div>
              <div class="entry-sub">${escapeHtml(proj.tagline)}</div>
              <p style="font-size:12.5px;color:#334155;">${escapeHtml(proj.description)}</p>
            </div>`
          )
          .join("")}
      </div>
    </section>`
        : ""
    }

    <section>
      <h2>Education</h2>
      ${education
        .map(
          (edu) => `<div class="entry">
            <div class="entry-head">
              <div class="entry-title">${escapeHtml(edu.degree)}</div>
              <div class="entry-date">${escapeHtml(edu.period)}</div>
            </div>
            <div class="entry-sub">${escapeHtml(edu.institution)}${edu.grade ? ` — ${escapeHtml(edu.grade)}` : ""}</div>
          </div>`
        )
        .join("")}
    </section>

    <section>
      <h2>Core Competencies</h2>
      ${skillGroups
        .map(
          (grp) => `<div class="entry">
            <div class="entry-sub" style="color:#0f172a;font-weight:600;">${escapeHtml(grp.title)}</div>
            <div>${grp.items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}</div>
          </div>`
        )
        .join("")}
    </section>

    ${
      config.showCredentials && credentials.length > 0
        ? `<section>
      <h2>Licenses &amp; Certifications</h2>
      <ul>
        ${credentials
          .map(
            (c) =>
              `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.date)})${c.credentialId ? ` [ID: ${escapeHtml(c.credentialId)}]` : ""}</li>`
          )
          .join("")}
      </ul>
    </section>`
        : ""
    }

    ${
      config.showReferees && referees.length > 0
        ? `<section>
      <h2>Referees</h2>
      <div class="grid-2">
        ${referees
          .map(
            (ref) => `<div class="entry">
              <div class="entry-title">${escapeHtml(ref.name)}</div>
              <div class="entry-sub">${escapeHtml(ref.role)}, ${escapeHtml(ref.organization)}</div>
              <div style="font-size:12px;color:#475569;">${escapeHtml(ref.phone)} • ${escapeHtml(ref.email)}</div>
            </div>`
          )
          .join("")}
      </div>
    </section>`
        : ""
    }
  </article>
</body>
</html>`;
}
