"use client";

import React, { useState, useRef } from "react";
import {
  Briefcase,
  GraduationCap,
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Mail,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SectionContainer } from "@/components/ui/SectionContainer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { EMAIL, WHATSAPP_URL } from "@/lib/utils";

const OPEN_ROLES = [
  {
    id: "trainer",
    title: "Finance Trainer",
    badge: "In-Person Chennai & Online",
    commitment: "Full-Time / Visiting",
    summary:
      "Deliver interactive, jargon-free financial education workshops for schools (Grades 6–12), colleges (placement batches), and corporate workplace teams.",
    keyResponsibilities: [
      "Facilitate active learning modules: budgeting, salary slips, taxes, and debt-trap prevention.",
      "Engage cohorts with hands-on simulations, cash-flow drills, and safe Q&A sessions.",
      "Strictly adhere to RupeeValcore's non-advisory charter (zero product selling, zero stock tips).",
      "Collect and report cohort feedback to continually enhance pedagogical outcomes.",
    ],
    idealProfile: [
      "Passionate communicator with genuine commitment to financial literacy.",
      "Holds NISM Series-XII certification (or willing to obtain with company support).",
      "Background in Finance, Economics, Commerce, or related fields.",
      "Fluent in English and/or Tamil.",
    ],
  },
  {
    id: "intern",
    title: "Finance / Financial Literacy Intern",
    badge: "Chennai & Hybrid",
    commitment: "2 to 6 Months Internship",
    summary:
      "Work directly with senior educators to research, design, and pilot real-world financial literacy activities, case studies, and digital safety curricula.",
    keyResponsibilities: [
      "Research personal finance trends, youth banking habits, and emerging financial scams.",
      "Help design gamified budgeting scenarios and educational case studies.",
      "Assist in coordinating and delivering on-campus institutional bootcamps.",
      "Analyze pre- and post-workshop financial readiness assessment data.",
    ],
    idealProfile: [
      "Current undergraduate, postgraduate, or recent graduate with high curiosity.",
      "Strong analytical, writing, and presentation skills.",
      "Desire to make a lasting social impact on youth financial empowerment.",
      "Basic understanding of personal finance and digital payment mechanisms.",
    ],
  },
];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

export default function CareersPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Finance Trainer",
    education: "",
    experience: "Fresher",
    location: "Chennai",
    introduction: "",
    website_url: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    setErrorMessage(null);
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    validateAndSetFile(file);
  };

  const validateAndSetFile = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase() || "";

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError("Please upload your resume in PDF, DOC, or DOCX format.");
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError("File size exceeds 10 MB. Please upload a smaller document.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setFileError(null);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedFile) {
      setFileError("Please upload your resume in PDF, DOC, or DOCX format.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("role", formData.role);
      payload.append("education", formData.education);
      payload.append("experience", formData.experience);
      payload.append("location", formData.location);
      payload.append("introduction", formData.introduction);
      payload.append("website_url", formData.website_url);
      payload.append("resume", selectedFile);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your application right now. Please try again.");
      }

      setSubmitSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unable to submit your application right now. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-24">
      <SectionContainer className="max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
            ]}
          />
        </div>

        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/25 bg-accent/5 text-accent text-xs font-heading font-semibold uppercase tracking-wider mb-5">
            <Briefcase className="w-3.5 h-3.5 text-accent" />
            <span>JOIN OUR MISSION &bull; TEACHING HOW MONEY WORKS</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-foreground tracking-tight leading-[1.1] mb-6">
            Careers at{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#E5B558] to-accent">
              RupeeValcore
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
            We are building real-life financial capability for school students, college placement cohorts, and workplace teams across India. If you believe financial literacy should be practical, jargon-free, and 100% unbiased &mdash; we would love to work with you.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-muted-foreground pt-4 border-t border-border/40">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>100% Non-Advisory Education</span>
            </div>
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-accent" />
              <span>NISM Series-XII Aligned</span>
            </div>
            <div className="flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-sapphire-500" />
              <span>Direct Youth &amp; Community Impact</span>
            </div>
          </div>
        </div>

        {/* Open Roles Section */}
        <div className="mb-20">
          <div className="max-w-3xl mb-8 text-left">
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-foreground mb-2">
              Current Open Roles
            </h2>
            <p className="text-sm text-muted-foreground">
              Select a position below or fill out the application form directly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.id}
                className="p-6 sm:p-8 rounded-3xl border border-border/80 bg-card flex flex-col justify-between text-left shadow-sm hover:border-accent/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent px-2.5 py-1 rounded bg-accent/10">
                      {role.commitment}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      {role.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-xl sm:text-2xl text-foreground mb-3">
                    {role.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                    {role.summary}
                  </p>

                  <div className="space-y-4 mb-6 pt-4 border-t border-border/50">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                        Key Responsibilities:
                      </div>
                      <ul className="space-y-1.5">
                        {role.keyResponsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                        Ideal Profile:
                      </div>
                      <ul className="space-y-1.5">
                        {role.idealProfile.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <a
                  href="#apply"
                  onClick={() => setFormData((prev) => ({ ...prev, role: role.title }))}
                  className="w-full py-3 rounded-xl border border-border bg-muted/40 hover:bg-card text-xs sm:text-sm font-bold text-foreground text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply for this Role</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form Section */}
        <div id="apply" className="scroll-mt-28 mb-20 max-w-3xl mx-auto text-left">
          <div className="rounded-3xl border border-accent/30 bg-card p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="mb-8 border-b border-border/60 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent mb-3">
                Online Application
              </div>
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-foreground mb-2">
                Apply for a Role
              </h2>
              <p className="text-sm text-muted-foreground">
                Complete the fields below and attach your resume. Your application is securely transmitted directly to our recruitment inbox without permanent cloud storage.
              </p>
            </div>

            {submitSuccess ? (
              <div className="py-12 px-6 text-center space-y-5 animate-in fade-in">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-foreground">
                  Application Received
                </h3>
                <p className="text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you for your interest in RupeeValcore. Your application has been received successfully.
                </p>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitSuccess(false);
                      setSelectedFile(null);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        role: "Finance Trainer",
                        education: "",
                        experience: "Fresher",
                        location: "Chennai",
                        introduction: "",
                        website_url: "",
                      });
                    }}
                    className="btn-secondary py-3 px-6 text-xs sm:text-sm font-semibold rounded-xl border border-border cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_url">Website URL</label>
                  <input
                    type="text"
                    id="website_url"
                    name="website_url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Select Target Role <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="role"
                    name="role"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <option value="Finance Trainer">Finance Trainer</option>
                    <option value="Finance / Financial Literacy Intern">Finance / Financial Literacy Intern</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Phone / WhatsApp <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Current Location <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      required
                      placeholder="e.g. Chennai, Tamil Nadu"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="education" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Education &amp; Qualifications <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="education"
                      name="education"
                      required
                      placeholder="e.g. B.Com / MBA Finance / NISM"
                      value={formData.education}
                      onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="experience" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      Relevant Experience <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="experience"
                      name="experience"
                      required
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    >
                      <option value="Fresher">Fresher</option>
                      <option value="0–1 year">0–1 year</option>
                      <option value="1–2 years">1–2 years</option>
                      <option value="Other relevant experience">Other relevant experience</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="introduction" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Short Introduction / Why RupeeValcore? <span className="text-muted-foreground font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="introduction"
                    name="introduction"
                    rows={3}
                    placeholder="Tell us a little about your passion for financial education and what excites you about this role..."
                    value={formData.introduction}
                    onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-y"
                  />
                </div>

                {/* Resume Upload Box (PDF, DOC, DOCX, Max 10 MB) */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="resume" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Resume Required <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      PDF, DOC or DOCX (Max 10 MB)
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground mb-3">
                    Please upload your latest resume in PDF, DOC or DOCX format.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    id="resume"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  {!selectedFile ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-border hover:border-accent/50 rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-colors bg-muted/20 hover:bg-muted/40 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <div className="text-sm font-bold text-foreground mb-1">
                        Click to upload resume or drag &amp; drop
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Supported formats: PDF, DOC, DOCX up to 10 MB
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-foreground truncate">
                            {selectedFile.name}
                          </div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {formatFileSize(selectedFile.size)}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  )}

                  {fileError && (
                    <div className="mt-2 text-xs font-semibold text-rose-500 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{fileError}</span>
                    </div>
                  )}
                </div>

                {errorMessage && (
                  <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs sm:text-sm text-rose-500 font-medium flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-4 border-t border-border/60">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-accent w-full py-4 px-8 text-base font-bold flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-accent/20 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-muted-foreground text-center mt-3 font-medium">
                    Your resume is transmitted strictly via email attachment with no permanent cloud file storage.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Alternative Application Channels (Sections 22 & 23) */}
        <div className="mb-16">
          <div className="max-w-3xl mb-8 text-left">
            <h2 className="font-heading font-black text-xl sm:text-2xl text-foreground mb-2">
              Alternative Ways to Apply
            </h2>
            <p className="text-sm text-muted-foreground">
              Prefer direct messaging or email? You can also connect with our recruitment coordinator directly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-border/80 bg-card flex flex-col justify-between text-left">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mb-4">
                  <FaWhatsapp className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-1">
                  Prefer WhatsApp?
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                  Send your resume and introduction directly to our recruitment line on WhatsApp for quick coordination.
                </p>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 text-xs sm:text-sm font-bold text-[#25D366] text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Apply via WhatsApp &rarr;</span>
              </a>
            </div>

            <div className="p-6 rounded-2xl border border-border/80 bg-card flex flex-col justify-between text-left">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-1">
                  Prefer Email?
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                  Email your CV directly to our official address with the subject line containing your target role and name.
                </p>
              </div>

              <a
                href={"mailto:" + EMAIL + "?subject=" + encodeURIComponent("Career Application at RupeeValcore")}
                className="w-full py-3 rounded-xl border border-border bg-muted/40 hover:bg-card text-xs sm:text-sm font-bold text-foreground text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Application via Email &rarr;</span>
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-muted/20 p-6 sm:p-8 text-left">
          <h3 className="font-heading font-bold text-base sm:text-lg text-foreground mb-2 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>Our Non-Advisory Culture &amp; Commitment</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            At RupeeValcore, trainers and team members are educators &mdash; not salespeople. We do not sell insurance, mutual funds, stocks, or credit cards, nor do we earn referral fees. All team members are trained to uphold strict non-commercial educational integrity.
          </p>
        </div>
      </SectionContainer>
    </div>
  );
}
