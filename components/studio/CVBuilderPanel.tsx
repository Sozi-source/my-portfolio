"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Download,
  FileCode,
  FileJson,
  FileText,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
} from "lucide-react";
import { generateCVPdfBytes, triggerBlobDownload } from "@/lib/pdf-export";
import {
  CREDENTIALS,
  EDUCATION,
  PRIVATE_REFEREES,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import {
  CV_PRESETS,
  CVDensity,
  CVDocumentConfig,
  CVPresetId,
  CVTemplateId,
  generateStandaloneCVHtml,
  getPresetConfig,
} from "@/lib/cv-builder";
import { CVPreviewSheet } from "./CVPreviewSheet";

const STORAGE_KEY = "wo_cv_studio_draft_v2";

const ACCENT_CHOICES = [
  { label: "Clinical Teal", hex: "#0d9488" },
  { label: "Emerald Forest", hex: "#059669" },
  { label: "Ocean Cyan", hex: "#0284c7" },
  { label: "Engineering Cobalt", hex: "#1d4ed8" },
  { label: "Royal Indigo", hex: "#4338ca" },
  { label: "Plum Violet", hex: "#7c3aed" },
  { label: "Executive Obsidian", hex: "#0f172a" },
  { label: "Slate Graphite", hex: "#334155" },
  { label: "Burgundy Wine", hex: "#9f1239" },
  { label: "Terracotta Coral", hex: "#c2410c" },
  { label: "Warm Amber", hex: "#b45309" },
  { label: "Deep Pine", hex: "#14532d" },
];

const TEMPLATES: Array<{ id: CVTemplateId; label: string; note: string }> = [
  { id: "executive-ats", label: "Executive ATS", note: "Single-column, clean parser" },
  { id: "editorial-split", label: "Editorial Split", note: "Dark sidebar + narrative" },
  { id: "dual-bento", label: "Dual Bento", note: "Clinical × Tech columns" },
];

function toggleItem(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function CVBuilderPanel() {
  const [config, setConfig] = useState<CVDocumentConfig>(() =>
    getPresetConfig("dual-healthtech")
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CVDocumentConfig;
          if (parsed && parsed.fullName && Array.isArray(parsed.selectedExperienceIds)) {
            setConfig(parsed);
          }
        }
      } catch {
        // Ignore malformed local draft
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const applyPreset = (presetId: CVPresetId) => {
    setConfig(getPresetConfig(presetId));
  };

  const handleSaveDraft = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleReset = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setConfig(getPresetConfig(config.presetId));
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneCVHtml(config);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Wilfred-Osozi-CV-${config.presetId}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Wilfred-Osozi-CV-${config.presetId}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    try {
      const bytes = await generateCVPdfBytes(config);
      triggerBlobDownload(bytes, `Wilfred-Osozi-CV-${config.presetId}.pdf`);
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Export & Preset Action Bar */}
      <div className="no-print flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Multi-Role CV Generator</span>
          </div>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
            Tailored CV Studio
          </h2>
          <p className="text-sm text-slate-600">
            Switch role presets, toggle individual experiences or referees, pick a layout,
            and print directly to a clean A4 PDF.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {savedNotice ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{savedNotice ? "Saved Draft" : "Save Draft"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
            <span>JSON</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            <FileCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download HTML</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Layout</span>
          </button>
          <button
            type="button"
            disabled={exportingPdf}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-teal-700 disabled:opacity-50"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{exportingPdf ? "Generating PDF..." : "Download PDF"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Controls Sidebar (hidden in print) */}
        <aside className="no-print space-y-5 xl:col-span-5">
          {/* 1. Role Presets */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-body text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Role Preset
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {CV_PRESETS.map((preset) => {
                const active = config.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      active
                        ? "border-teal-600 bg-teal-50/70 ring-1 ring-teal-600"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {preset.label}
                      </span>
                      <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-teal-800 border border-teal-200">
                        {preset.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600">
                      {preset.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Template, Accent & Density */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <div>
              <h3 className="font-body text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Template &amp; Styling
              </h3>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() =>
                      setConfig((prev) => ({ ...prev, templateId: tpl.id }))
                    }
                    className={`rounded-xl border p-2.5 text-left ${
                      config.templateId === tpl.id
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-xs font-bold">{tpl.label}</div>
                    <div
                      className={`mt-0.5 text-[10px] ${
                        config.templateId === tpl.id
                          ? "text-slate-300"
                          : "text-slate-500"
                      }`}
                    >
                      {tpl.note}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  Color Palette ({config.accentHex.toUpperCase()})
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {ACCENT_CHOICES.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.label}
                      aria-label={`Select ${c.label}`}
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, accentHex: c.hex }))
                      }
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        config.accentHex.toLowerCase() === c.hex.toLowerCase()
                          ? "scale-110 border-slate-900 ring-2 ring-slate-300"
                          : "border-white shadow-xs hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                  <label
                    title="Custom color picker"
                    className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <input
                      type="color"
                      aria-label="Choose custom accent color"
                      value={config.accentHex}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, accentHex: e.target.value }))
                      }
                      className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  Density
                </span>
                <div className="mt-1.5 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                  {(["compact", "balanced", "spacious"] as CVDensity[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, density: d }))}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize ${
                        config.density === d
                          ? "bg-white text-slate-900 shadow-2xs"
                          : "text-slate-600"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3. Role Headline & Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
            <h3 className="font-body text-xs font-bold uppercase tracking-wider text-slate-500">
              3. Identity &amp; Summary
            </h3>

            <div>
              <label
                htmlFor="cv-target-title"
                className="block text-xs font-semibold text-slate-700"
              >
                Target Role Headline
              </label>
              <input
                id="cv-target-title"
                type="text"
                value={config.targetTitle}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, targetTitle: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="cv-summary"
                className="block text-xs font-semibold text-slate-700"
              >
                Professional Summary
              </label>
              <textarea
                id="cv-summary"
                rows={4}
                value={config.summary}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, summary: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cv-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email
                </label>
                <input
                  id="cv-email"
                  type="email"
                  value={config.email}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>
              <div>
                <label
                  htmlFor="cv-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Phone
                </label>
                <input
                  id="cv-phone"
                  type="text"
                  value={config.phone}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* 4. Granular Section & Item Selection */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <h3 className="font-body text-xs font-bold uppercase tracking-wider text-slate-500">
              4. Include Sections &amp; Items
            </h3>

            <div className="flex flex-wrap gap-3 border-b border-slate-100 pb-3 text-xs font-medium text-slate-700">
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.showProjects}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, showProjects: e.target.checked }))
                  }
                />
                <span>Projects</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.showCredentials}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, showCredentials: e.target.checked }))
                  }
                />
                <span>Credentials</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.showReferees}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, showReferees: e.target.checked }))
                  }
                />
                <span>Referees</span>
              </label>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800">
                Work Experience
              </div>
              {WORK_EXPERIENCE.map((exp) => (
                <label
                  key={exp.id}
                  className="flex items-start gap-2 text-xs text-slate-700"
                >
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={config.selectedExperienceIds.includes(exp.id)}
                    onChange={() =>
                      setConfig((prev) => ({
                        ...prev,
                        selectedExperienceIds: toggleItem(
                          prev.selectedExperienceIds,
                          exp.id
                        ),
                      }))
                    }
                  />
                  <span>
                    <strong className="text-slate-900">{exp.title}</strong> ({exp.period})
                  </span>
                </label>
              ))}
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-3">
              <div className="text-xs font-semibold text-slate-800">Education</div>
              {EDUCATION.map((edu) => (
                <label
                  key={edu.id}
                  className="flex items-start gap-2 text-xs text-slate-700"
                >
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={config.selectedEducationIds.includes(edu.id)}
                    onChange={() =>
                      setConfig((prev) => ({
                        ...prev,
                        selectedEducationIds: toggleItem(
                          prev.selectedEducationIds,
                          edu.id
                        ),
                      }))
                    }
                  />
                  <span>{edu.degree}</span>
                </label>
              ))}
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-3">
              <div className="text-xs font-semibold text-slate-800">
                Domain Skill Groups &amp; Individual Skills
              </div>
              {SKILL_GROUPS.map((grp) => {
                const groupEnabled = config.selectedSkillGroupIds.includes(grp.id);
                return (
                  <div
                    key={grp.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5"
                  >
                    <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={groupEnabled}
                          onChange={() =>
                            setConfig((prev) => {
                              const enabling = !prev.selectedSkillGroupIds.includes(grp.id);
                              const nextGroups = toggleItem(prev.selectedSkillGroupIds, grp.id);
                              const baseSkills = prev.selectedSkills ?? [];
                              const nextSkills = enabling
                                ? Array.from(new Set([...baseSkills, ...grp.items]))
                                : baseSkills.filter((s) => !grp.items.includes(s));
                              return {
                                ...prev,
                                selectedSkillGroupIds: nextGroups,
                                selectedSkills: nextSkills,
                              };
                            })
                          }
                        />
                        <span>{grp.title}</span>
                      </span>
                      <span className="text-[10px] font-medium text-slate-500">
                        {
                          grp.items.filter((s) =>
                            (config.selectedSkills ?? []).includes(s)
                          ).length
                        }
                        /{grp.items.length}
                      </span>
                    </label>

                    {groupEnabled ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {grp.items.map((skill) => {
                          const active = (config.selectedSkills ?? grp.items).includes(
                            skill
                          );
                          return (
                            <button
                              key={skill}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setConfig((prev) => ({
                                  ...prev,
                                  selectedSkills: toggleItem(
                                    prev.selectedSkills ?? grp.items,
                                    skill
                                  ),
                                }))
                              }
                              className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                active
                                  ? "bg-slate-900 text-white"
                                  : "border border-slate-200 bg-white text-slate-500 hover:text-slate-800"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {config.showProjects ? (
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="text-xs font-semibold text-slate-800">Projects</div>
                {PROJECTS.map((proj) => (
                  <label
                    key={proj.id}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5"
                      checked={config.selectedProjectIds.includes(proj.id)}
                      onChange={() =>
                        setConfig((prev) => ({
                          ...prev,
                          selectedProjectIds: toggleItem(
                            prev.selectedProjectIds,
                            proj.id
                          ),
                        }))
                      }
                    />
                    <span>{proj.title}</span>
                  </label>
                ))}
              </div>
            ) : null}

            {config.showCredentials ? (
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="text-xs font-semibold text-slate-800">
                  Credentials ({config.selectedCredentialIds.length} selected)
                </div>
                <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
                  {CREDENTIALS.map((cred) => (
                    <label
                      key={cred.id}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <input
                        type="checkbox"
                        className="mt-0.5"
                        checked={config.selectedCredentialIds.includes(cred.id)}
                        onChange={() =>
                          setConfig((prev) => ({
                            ...prev,
                            selectedCredentialIds: toggleItem(
                              prev.selectedCredentialIds,
                              cred.id
                            ),
                          }))
                        }
                      />
                      <span>
                        {cred.name} ({cred.date})
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ) : null}

            {config.showReferees ? (
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="text-xs font-semibold text-slate-800">Referees</div>
                {PRIVATE_REFEREES.map((ref) => (
                  <label
                    key={ref.id}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5"
                      checked={config.selectedRefereeIds.includes(ref.id)}
                      onChange={() =>
                        setConfig((prev) => ({
                          ...prev,
                          selectedRefereeIds: toggleItem(
                            prev.selectedRefereeIds,
                            ref.id
                          ),
                        }))
                      }
                    />
                    <span>
                      {ref.name} ({ref.organization})
                    </span>
                  </label>
                ))}
              </div>
            ) : null}
          </div>
        </aside>

        {/* Live A4 Preview Sheet */}
        <div className="xl:col-span-7">
          <div className="no-print mb-3 flex items-center justify-between text-xs text-slate-500">
            <span>Live A4 Preview — updates automatically</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save as PDF via Print</span>
            </button>
          </div>
          <CVPreviewSheet config={config} />
        </div>
      </div>
    </div>
  );
}
