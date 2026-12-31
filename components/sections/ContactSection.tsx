"use client";

import React, { useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const headingId = useId();
  const statusId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    if (field === "subject" && trimmed.length < 3) {
      return "Please enter a subject (at least 3 characters).";
    }
    if (field === "message" && trimmed.length < 10) {
      return "Please write a message of at least 10 characters.";
    }
    return undefined;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      subject: validateField("subject", subject),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    const firstInvalidKey = (Object.keys(nextErrors) as Array<keyof FieldErrors>).find(
      (k) => Boolean(nextErrors[k])
    );
    if (firstInvalidKey) {
      const target = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidKey}"]`
      );
      target?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          companyWebsite,
        }),
      });
      const data = (await res.json()) as { error?: string; ok?: boolean };
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: data.error || "Unable to send your message right now.",
        });
        return;
      }

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
      setStatusMessage({
        type: "success",
        text: "Thank you — your inquiry has been received. I typically respond within 24 hours.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please email me directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              Get In Touch
            </p>
            <h2
              id={headingId}
              className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl"
            >
              Let&apos;s build or collaborate
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Open to full-stack engineering roles, digital health consulting,
              academic curriculum leadership, and clinical nutrition partnerships.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Mail className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <a href={`mailto:${PROFILE.email}`} className="font-medium hover:text-teal-700">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Phone className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <a href="tel:+254711390861" className="font-medium hover:text-teal-700">
                  {PROFILE.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <MapPin className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>{PROFILE.location} • Remote Worldwide</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-labelledby={headingId}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div
                id={statusId}
                aria-live="polite"
                className="mb-4"
              >
                {statusMessage ? (
                  <div
                    className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                      statusMessage.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-rose-200 bg-rose-50 text-rose-900"
                    }`}
                  >
                    {statusMessage.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                ) : null}
              </div>

              {/* Honeypot spam guard */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your Name <span aria-hidden="true" className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({
                          ...prev,
                          name: validateField("name", e.target.value),
                        }));
                      }
                    }}
                    onBlur={(e) =>
                      setErrors((prev) => ({
                        ...prev,
                        name: validateField("name", e.target.value),
                      }))
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-teal-600"
                    placeholder="Jane Doe"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1 text-xs text-rose-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email Address <span aria-hidden="true" className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    autoCapitalize="none"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({
                          ...prev,
                          email: validateField("email", e.target.value),
                        }));
                      }
                    }}
                    onBlur={(e) =>
                      setErrors((prev) => ({
                        ...prev,
                        email: validateField("email", e.target.value),
                      }))
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-teal-600"
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1 text-xs text-rose-600">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800"
                >
                  Subject <span aria-hidden="true" className="text-rose-600">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) {
                      setErrors((prev) => ({
                        ...prev,
                        subject: validateField("subject", e.target.value),
                      }));
                    }
                  }}
                  onBlur={(e) =>
                    setErrors((prev) => ({
                      ...prev,
                      subject: validateField("subject", e.target.value),
                    }))
                  }
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-teal-600"
                  placeholder="Engineering role, HealthTech project, or consultation"
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="mt-1 text-xs text-rose-600">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message <span aria-hidden="true" className="text-rose-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({
                        ...prev,
                        message: validateField("message", e.target.value),
                      }));
                    }
                  }}
                  onBlur={(e) =>
                    setErrors((prev) => ({
                      ...prev,
                      message: validateField("message", e.target.value),
                    }))
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 focus:border-teal-600"
                  placeholder="Share context about your team, project, or timeline..."
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1 text-xs text-rose-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Sending Inquiry..." : "Send Inquiry"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
