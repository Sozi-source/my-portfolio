"use client";

import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  CREDENTIALS,
  EDUCATION,
  PRIVATE_REFEREES,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import { CVDocumentConfig, resolveGroupSkills } from "@/lib/cv-builder";

export interface ImagePdfSource {
  url: string;
  mimeType?: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

/**
 * Normalizes strings to WinAnsi-safe characters for built-in PDF standard fonts.
 */
function toWinAnsiSafe(input: string): string {
  return input
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll("•", "-")
    .replaceAll("→", "->")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return [13 / 255, 148 / 255, 136 / 255];
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

async function fetchImageAsJpegBytes(
  url: string
): Promise<{ jpegBytes: Uint8Array; width: number; height: number }> {
  const res = await fetch(url, { credentials: "same-origin" });
  if (!res.ok) {
    throw new Error(`Failed to fetch document (${res.status})`);
  }
  const blob = await res.blob();
  const bitmap = await createImageBitmap(blob);

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas context unavailable.");
  }

  // White background avoids dark/black alpha artifacts when converting transparent WebP/PNG to JPEG
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();

  const jpegBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("JPEG encoding failed."))),
      "image/jpeg",
      0.94
    );
  });

  const buf = await jpegBlob.arrayBuffer();
  return {
    jpegBytes: new Uint8Array(buf),
    width: canvas.width,
    height: canvas.height,
  };
}

async function appendImagePage(pdfDoc: PDFDocument, item: ImagePdfSource) {
  const { jpegBytes, width, height } = await fetchImageAsJpegBytes(item.url);
  const embedded = await pdfDoc.embedJpg(jpegBytes);

  // Use A4 portrait or landscape to match image orientation
  const isLandscape = width > height;
  const pageWidth = isLandscape ? 841.89 : 595.28;
  const pageHeight = isLandscape ? 595.28 : 841.89;
  const page = pdfDoc.addPage([pageWidth, pageHeight]);

  const margin = 28;
  const footerHeight = 22;
  const availWidth = pageWidth - margin * 2;
  const availHeight = pageHeight - margin * 2 - footerHeight;
  const scale = Math.min(availWidth / width, availHeight / height);

  const drawWidth = width * scale;
  const drawHeight = height * scale;
  const x = (pageWidth - drawWidth) / 2;
  const y = margin + footerHeight + (availHeight - drawHeight) / 2;

  page.drawImage(embedded, {
    x,
    y,
    width: drawWidth,
    height: drawHeight,
  });

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const footerText = toWinAnsiSafe(
    `${item.title} | ${item.issuer} (${item.date})${
      item.credentialId ? ` | ID: ${item.credentialId}` : ""
    }`
  );
  page.drawText(footerText, {
    x: margin,
    y: 16,
    size: 8.5,
    font,
    color: rgb(0.39, 0.45, 0.55),
  });
}

export async function generateSingleDocumentPdf(
  item: ImagePdfSource
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(toWinAnsiSafe(item.title));
  pdfDoc.setAuthor("Wilfred Osozi");
  await appendImagePage(pdfDoc, item);
  return pdfDoc.save();
}

export async function generateMergedDocumentsPdf(
  items: ImagePdfSource[]
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Wilfred Osozi - Verified Credentials Bundle");
  pdfDoc.setAuthor("Wilfred Osozi");
  for (const item of items) {
    if (item.mimeType?.includes("pdf")) {
      const res = await fetch(item.url, { credentials: "same-origin" });
      if (!res.ok) continue;
      const srcDoc = await PDFDocument.load(await res.arrayBuffer());
      const copied = await pdfDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      for (const page of copied) {
        pdfDoc.addPage(page);
      }
    } else {
      await appendImagePage(pdfDoc, item);
    }
  }
  return pdfDoc.save();
}

export async function generateCVPdfBytes(
  config: CVDocumentConfig
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(toWinAnsiSafe(`${config.fullName} - ${config.targetTitle}`));
  pdfDoc.setAuthor(toWinAnsiSafe(config.fullName));

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const [ar, ag, ab] = hexToRgbTuple(config.accentHex);
  const accentColor = rgb(ar, ag, ab);
  const slate900 = rgb(15 / 255, 23 / 255, 42 / 255);
  const slate600 = rgb(71 / 255, 85 / 255, 105 / 255);
  const borderGray = rgb(226 / 255, 232 / 255, 240 / 255);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const margin = 42;
  const contentWidth = pageWidth - margin * 2;

  const baseSize =
    config.density === "compact" ? 9 : config.density === "spacious" ? 10.5 : 9.75;
  const lineGap = baseSize * 1.42;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let cursorY = pageHeight - margin;

  const ensureSpace = (needed: number) => {
    if (cursorY - needed < margin) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      cursorY = pageHeight - margin;
    }
  };

  const wrapLines = (
    text: string,
    font: typeof fontRegular,
    size: number,
    maxWidth: number
  ): string[] => {
    const safe = toWinAnsiSafe(text);
    const words = safe.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let current = "";

    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(test, size) <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines.length > 0 ? lines : [""];
  };

  const drawParagraph = (
    text: string,
    opts?: {
      font?: typeof fontRegular;
      size?: number;
      color?: ReturnType<typeof rgb>;
      indent?: number;
      afterGap?: number;
    }
  ) => {
    const font = opts?.font ?? fontRegular;
    const size = opts?.size ?? baseSize;
    const color = opts?.color ?? slate900;
    const indent = opts?.indent ?? 0;
    const lines = wrapLines(text, font, size, contentWidth - indent);

    for (const line of lines) {
      ensureSpace(lineGap);
      page.drawText(line, {
        x: margin + indent,
        y: cursorY,
        size,
        font,
        color,
      });
      cursorY -= lineGap;
    }
    if (opts?.afterGap) cursorY -= opts.afterGap;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(28);
    cursorY -= 6;
    page.drawText(toWinAnsiSafe(title.toUpperCase()), {
      x: margin,
      y: cursorY,
      size: 9.5,
      font: fontBold,
      color: accentColor,
    });
    cursorY -= 5;
    page.drawLine({
      start: { x: margin, y: cursorY },
      end: { x: pageWidth - margin, y: cursorY },
      thickness: 0.8,
      color: borderGray,
    });
    cursorY -= 12;
  };

  // Top accent bar
  page.drawRectangle({
    x: 0,
    y: pageHeight - 6,
    width: pageWidth,
    height: 6,
    color: accentColor,
  });

  // Header
  page.drawText(toWinAnsiSafe(config.fullName), {
    x: margin,
    y: cursorY,
    size: 20,
    font: fontBold,
    color: slate900,
  });
  cursorY -= 18;

  drawParagraph(config.targetTitle, {
    font: fontBold,
    size: 11,
    color: accentColor,
    afterGap: 2,
  });

  drawParagraph(
    [config.location, config.email, config.phone, config.github, config.linkedin]
      .filter(Boolean)
      .join("  |  "),
    {
      size: 8.5,
      color: slate600,
      afterGap: 6,
    }
  );

  // Summary
  drawSectionHeading("Professional Summary");
  drawParagraph(config.summary, { afterGap: 4 });

  // Experience
  const experiences = WORK_EXPERIENCE.filter((e) =>
    config.selectedExperienceIds.includes(e.id)
  );
  if (experiences.length > 0) {
    drawSectionHeading("Experience");
    for (const exp of experiences) {
      ensureSpace(36);
      const periodSafe = toWinAnsiSafe(exp.period);
      const periodWidth = fontRegular.widthOfTextAtSize(periodSafe, 8.5);
      page.drawText(toWinAnsiSafe(exp.title), {
        x: margin,
        y: cursorY,
        size: baseSize + 0.5,
        font: fontBold,
        color: slate900,
      });
      page.drawText(periodSafe, {
        x: pageWidth - margin - periodWidth,
        y: cursorY,
        size: 8.5,
        font: fontRegular,
        color: slate600,
      });
      cursorY -= lineGap;

      drawParagraph(`${exp.company} - ${exp.location}`, {
        size: baseSize - 0.5,
        color: slate600,
        afterGap: 2,
      });

      for (const ach of exp.achievements) {
        drawParagraph(`- ${ach}`, { indent: 10 });
      }
      cursorY -= 5;
    }
  }

  // Projects
  const projects = PROJECTS.filter((p) => config.selectedProjectIds.includes(p.id));
  if (config.showProjects && projects.length > 0) {
    drawSectionHeading("Selected Engineering Projects");
    for (const proj of projects) {
      ensureSpace(28);
      drawParagraph(`${proj.title} (${proj.tags.join(", ")})`, {
        font: fontBold,
      });
      drawParagraph(proj.description, { color: slate600, afterGap: 4 });
    }
  }

  // Education
  const education = EDUCATION.filter((e) =>
    config.selectedEducationIds.includes(e.id)
  );
  if (education.length > 0) {
    drawSectionHeading("Education");
    for (const edu of education) {
      ensureSpace(24);
      const periodSafe = toWinAnsiSafe(edu.period);
      const periodWidth = fontRegular.widthOfTextAtSize(periodSafe, 8.5);
      page.drawText(toWinAnsiSafe(edu.degree), {
        x: margin,
        y: cursorY,
        size: baseSize,
        font: fontBold,
        color: slate900,
      });
      page.drawText(periodSafe, {
        x: pageWidth - margin - periodWidth,
        y: cursorY,
        size: 8.5,
        font: fontRegular,
        color: slate600,
      });
      cursorY -= lineGap;
      drawParagraph(
        `${edu.institution}${edu.grade ? ` - ${edu.grade}` : ""}`,
        { color: slate600, afterGap: 3 }
      );
    }
  }

  // Skills
  const skillGroups = SKILL_GROUPS.filter((g) =>
    config.selectedSkillGroupIds.includes(g.id)
  )
    .map((g) => ({
      ...g,
      items: resolveGroupSkills(g.id, g.items, config.selectedSkills),
    }))
    .filter((g) => g.items.length > 0);
  if (skillGroups.length > 0) {
    drawSectionHeading("Core Competencies");
    for (const grp of skillGroups) {
      drawParagraph(grp.title, { font: fontBold, afterGap: 1 });
      for (const item of grp.items) {
        drawParagraph(`- ${item}`, { indent: 10 });
      }
      cursorY -= 3;
    }
  }

  // Credentials
  const credentials = CREDENTIALS.filter((c) =>
    config.selectedCredentialIds.includes(c.id)
  );
  if (config.showCredentials && credentials.length > 0) {
    drawSectionHeading("Licenses & Certifications");
    for (const cred of credentials) {
      drawParagraph(
        `- ${cred.name} - ${cred.issuer} (${cred.date})${
          cred.credentialId ? ` [ID: ${cred.credentialId}]` : ""
        }`,
        { indent: 8 }
      );
    }
    cursorY -= 3;
  }

  // Referees
  const referees = PRIVATE_REFEREES.filter((r) =>
    config.selectedRefereeIds.includes(r.id)
  );
  if (config.showReferees && referees.length > 0) {
    drawSectionHeading("Referees");
    for (const ref of referees) {
      drawParagraph(
        `${ref.name} - ${ref.role}, ${ref.organization} | ${ref.phone} | ${ref.email}`,
        { afterGap: 2 }
      );
    }
  }

  return pdfDoc.save();
}

export function triggerBlobDownload(bytes: Uint8Array, filename: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
