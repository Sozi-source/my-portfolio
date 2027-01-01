import fs from "fs/promises";
import path from "path";
import { getCloudflareEnvSafe } from "@/lib/cloudflare";

export type VaultCategory =
  | "academic"
  | "professional"
  | "pedagogy"
  | "tech"
  | "cpd"
  | "cv";

export interface VaultDocumentMeta {
  id: string;
  title: string;
  category: VaultCategory;
  issuer: string;
  date: string;
  credentialId?: string;
  relativePath: string;
  mimeType: string;
  downloadName: string;
}

export const VAULT_DOCUMENTS: VaultDocumentMeta[] = [
  {
    id: "cert-degree",
    title: "BSc. Foods, Nutrition and Dietetics",
    category: "academic",
    issuer: "Egerton University",
    date: "2025",
    credentialId: "B44092",
    relativePath: "certificates/degree-cert.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-BSc-Nutrition-Degree.webp",
  },
  {
    id: "cert-licence",
    title: "Clinical Nutritionist Practice License",
    category: "professional",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "2017 – Active",
    credentialId: "KNDI/LIC/RG6975",
    relativePath: "certificates/licence.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-KNDI-Practice-License.webp",
  },
  {
    id: "cert-kndi-reg",
    title: "KNDI Certificate of Registration",
    category: "professional",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "February 2017",
    credentialId: "G/1919/17",
    relativePath: "certificates/kndi-reg.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-KNDI-Registration.webp",
  },
  {
    id: "cert-kndi-pediatric",
    title: "Pediatric Nutrition Specialist",
    category: "professional",
    issuer: "KNDI",
    date: "May 2024",
    credentialId: "KNDI/PED/2024/13579",
    relativePath: "certificates/kndi-pediatric.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-KNDI-Pediatric-Nutrition.webp",
  },
  {
    id: "ped-tveta-qms",
    title: "TVETA Internal Quality Assurance (QMS) Workshop",
    category: "pedagogy",
    issuer: "Technical and Vocational Education and Training Authority (TVETA)",
    date: "Sep – Oct 2026",
    credentialId: "TVETA/OR/1563/2026",
    relativePath: "pedagogy/tveta-qms-training.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-TVETA-QMS-Internal-Quality-Assurance.pdf",
  },
  {
    id: "cert-cbet",
    title: "Trainer of Trainers — Competency-Based Assessment (CBA)",
    category: "pedagogy",
    issuer: "TVET / CDACC",
    date: "2020",
    credentialId: "TVET/CBA/2020/67890",
    relativePath: "certificates/cbet-training.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-TVET-CBA-Trainer.webp",
  },
  {
    id: "cert-tvet-digital",
    title: "Digital Content Development",
    category: "pedagogy",
    issuer: "TVET / CDACC",
    date: "March 2021",
    credentialId: "TVET/DIG/2021/09876",
    relativePath: "certificates/tvet-digital.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-TVET-Digital-Content.webp",
  },
  // UNESCO IICBA / Pan African University / Castalia (Goocus) Pedagogical Certificates
  {
    id: "ped-dc1",
    title: "Digital Competency 1 (DC1)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "30 October 2026",
    relativePath: "pedagogy/digital-competency-1.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Digital-Competency-1.pdf",
  },
  {
    id: "ped-dc2",
    title: "Digital Competency 2 (DC2)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "7 November 2026",
    relativePath: "pedagogy/digital-competency-2.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Digital-Competency-2.pdf",
  },
  {
    id: "ped-grp1",
    title: "Gender Responsive Pedagogy 1 (GRP1)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "29 December 2026",
    relativePath: "pedagogy/gender-responsive-pedagogy-1.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Gender-Responsive-Pedagogy-1.pdf",
  },
  {
    id: "ped-grp2",
    title: "Gender Responsive Pedagogy 2 (GRP2)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "31 December 2026",
    relativePath: "pedagogy/gender-responsive-pedagogy-2.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Gender-Responsive-Pedagogy-2.pdf",
  },
  {
    id: "ped-mhpss1",
    title: "Mental Health and Psychosocial Support 1 (MHPSS1)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "23 December 2026",
    relativePath: "pedagogy/mental-health-psychosocial-support-1.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-MHPSS-1.pdf",
  },
  {
    id: "ped-mhpss2",
    title: "Mental Health and Psychosocial Support 2 (MHPSS2)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "24 December 2026",
    relativePath: "pedagogy/mental-health-psychosocial-support-2.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-MHPSS-2.pdf",
  },
  {
    id: "ped-mhpss3",
    title: "Mental Health and Psychosocial Support 3 (MHPSS3)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "25 December 2026",
    relativePath: "pedagogy/mental-health-psychosocial-support-3.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-MHPSS-3.pdf",
  },
  {
    id: "ped-tpva",
    title: "Teachers Preventing Violence in Africa (TPVA)",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "27 December 2026",
    relativePath: "pedagogy/teachers-preventing-violence-africa.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Teachers-Preventing-Violence.pdf",
  },
  {
    id: "ped-ltm",
    title: "Leadership & Team Management",
    category: "pedagogy",
    issuer: "UNESCO IICBA • Pan African University (PAU) • Castalia",
    date: "31 December 2026",
    relativePath: "pedagogy/leadership-team-management.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-UNESCO-Leadership-Team-Management.pdf",
  },
  // Tech & AI
  {
    id: "cert-cyberiad-ai",
    title: "Introduction to AI and LLMs",
    category: "tech",
    issuer: "Cyberiad Labs",
    date: "9 October 2026",
    credentialId: "CYB-MMCHZC66V8JS",
    relativePath: "certificates/cyberiad-ai-llms.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-Cyberiad-Intro-AI-LLMs.pdf",
  },
  {
    id: "cert-cyber-security",
    title: "Cyber Security Training",
    category: "tech",
    issuer: "Avenue Healthcare",
    date: "2025",
    relativePath: "certificates/avenue-cyber-security.pdf",
    mimeType: "application/pdf",
    downloadName: "Wilfred-Osozi-Avenue-Cyber-Security.pdf",
  },
  {
    id: "cert-alx-backend",
    title: "Back-End Web Development",
    category: "tech",
    issuer: "ALX Africa",
    date: "March 2026",
    credentialId: "eET9yRBMpY",
    relativePath: "certificates/alx-backend.png",
    mimeType: "image/png",
    downloadName: "Wilfred-Osozi-ALX-Back-End-Web.png",
  },
  {
    id: "cert-alx-prodev",
    title: "ProDev Frontend Engineering",
    category: "tech",
    issuer: "ALX Africa",
    date: "October 2025",
    credentialId: "ALX/PRO/2025/77889",
    relativePath: "certificates/alx-prodev.jpg",
    mimeType: "image/jpeg",
    downloadName: "Wilfred-Osozi-ALX-ProDev-Frontend.jpg",
  },
  {
    id: "cert-alx-frontend",
    title: "Front-End Web Development",
    category: "tech",
    issuer: "ALX Africa",
    date: "April 2025",
    credentialId: "ALX/FE/2025/44556",
    relativePath: "certificates/alx-frontend.jpg",
    mimeType: "image/jpeg",
    downloadName: "Wilfred-Osozi-ALX-Frontend-Web.jpg",
  },
  {
    id: "cert-alx-ai",
    title: "AI Starter Kit",
    category: "tech",
    issuer: "ALX Africa",
    date: "April 2025",
    credentialId: "ALX/AI/2025/11223",
    relativePath: "certificates/alx-ai.jpg",
    mimeType: "image/jpeg",
    downloadName: "Wilfred-Osozi-ALX-AI-Starter-Kit.jpg",
  },
  {
    id: "cert-alx-professional",
    title: "Professional Development Skills for Digital Age",
    category: "tech",
    issuer: "ALX Africa",
    date: "September 2024",
    credentialId: "ALX/PD/2024/24680",
    relativePath: "certificates/alx-professional.jpg",
    mimeType: "image/jpeg",
    downloadName: "Wilfred-Osozi-ALX-Professional-Development.jpg",
  },
  // Clinical CPD
  {
    id: "prof-ahaic",
    title: "Africa Health Agenda International Conference (AHAIC 2021)",
    category: "cpd",
    issuer: "Amref / AHAIC",
    date: "March 2021",
    relativePath: "professional/ahaic-2021.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-AHAIC-2021.webp",
  },
  {
    id: "prof-nutricia",
    title: "Bringing Science to Early Life: Nutricia Scientific Congress",
    category: "cpd",
    issuer: "Danone — One Planet, One Health",
    date: "July 2021",
    relativePath: "professional/nutricia-congress.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-Nutricia-Congress.webp",
  },
  {
    id: "prof-perioperative",
    title: "Peri-operative Nutrition Support",
    category: "cpd",
    issuer: "The Speak Nutrition Society",
    date: "2021",
    relativePath: "professional/perioperative-cpd.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-Perioperative-Nutrition-CPD.webp",
  },
  {
    id: "prof-kndi-workshop",
    title: "Legal Aspects of Nutrition & Dietetics Law in Kenya",
    category: "cpd",
    issuer: "Kenya Nutrition and Dietetics Institute (KNDI)",
    date: "December 2016",
    credentialId: "SN:0223",
    relativePath: "professional/kndi-workshop.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-KNDI-Law-Workshop.webp",
  },
  {
    id: "prof-covid",
    title: "COVID-19 Vaccination Certificate",
    category: "cpd",
    issuer: "Republic of Kenya — Ministry of Health",
    date: "1 February 2022",
    credentialId: "Batch XE528",
    relativePath: "professional/covid.webp",
    mimeType: "image/webp",
    downloadName: "Wilfred-Osozi-COVID19-Vaccination-Certificate.webp",
  },
  {
    id: "cv-legacy-html",
    title: "Original Dual-Specialist CV (HTML)",
    category: "cv",
    issuer: "Personal Archive",
    date: "2025",
    relativePath: "cv/index.html",
    mimeType: "text/html; charset=utf-8",
    downloadName: "Wilfred-Osozi-Dual-Specialist-CV.html",
  },
];

const VAULT_ROOT = path.resolve(process.cwd(), "private", "vault");

export function findVaultDocument(id: string): VaultDocumentMeta | undefined {
  return VAULT_DOCUMENTS.find((doc) => doc.id === id);
}

export async function readVaultDocument(
  id: string
): Promise<{ meta: VaultDocumentMeta; buffer: Buffer } | null> {
  const meta = findVaultDocument(id);
  if (!meta) return null;

  const cfEnv = await getCloudflareEnvSafe();
  if (cfEnv?.VAULT_BUCKET) {
    try {
      const obj = await cfEnv.VAULT_BUCKET.get(meta.relativePath);
      if (obj) {
        const arrBuf = await obj.arrayBuffer();
        return { meta, buffer: Buffer.from(arrBuf) };
      }
    } catch {
      // Fall through to local disk fallback
    }
  }

  const resolvedPath = path.resolve(VAULT_ROOT, meta.relativePath);
  if (!resolvedPath.startsWith(VAULT_ROOT + path.sep)) {
    return null;
  }

  try {
    const buffer = await fs.readFile(resolvedPath);
    return { meta, buffer };
  } catch {
    return null;
  }
}

export async function listVaultDocumentsWithStats() {
  const cfEnv = await getCloudflareEnvSafe();

  return Promise.all(
    VAULT_DOCUMENTS.map(async (doc) => {
      let sizeBytes = 0;
      let available = false;

      if (cfEnv?.VAULT_BUCKET) {
        try {
          const head = await cfEnv.VAULT_BUCKET.head(doc.relativePath);
          if (head) {
            sizeBytes = head.size;
            available = true;
          }
        } catch {
          available = false;
        }
      }

      if (!available) {
        const resolvedPath = path.resolve(VAULT_ROOT, doc.relativePath);
        try {
          const stat = await fs.stat(resolvedPath);
          sizeBytes = stat.size;
          available = stat.isFile();
        } catch {
          available = false;
        }
      }

      return {
        id: doc.id,
        title: doc.title,
        category: doc.category,
        issuer: doc.issuer,
        date: doc.date,
        credentialId: doc.credentialId,
        mimeType: doc.mimeType,
        downloadName: doc.downloadName,
        sizeBytes,
        available,
      };
    })
  );
}
