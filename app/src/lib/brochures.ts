/**
 * ============================================================
 * BROCHURE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================
 *
 * To update a brochure:
 *   1. Replace the PDF file in /public/downloads/
 *   2. If the filename changed, update the `pdfPath` field below.
 *
 * To update a Google Form URL:
 *   1. Update the `formUrl` field below.
 *   2. Or set the corresponding environment variable in .env.local
 *
 * No page components need to be modified for either update.
 * ============================================================
 */

export type BrochureKey =
  | "ai-schools"
  | "ai-colleges"
  | "finance-schools"
  | "finance-colleges"
  | "finance-corporate"
  | "finance-individual";

export type BrochureConfig = {
  key: BrochureKey;
  title: string;
  downloadLabel: string;
  pdfPath: string;
  formUrl: string;
  category: string;
  pageRoute: string;
};

const DEFAULT_SCHOOL_FORM = "https://forms.gle/GKQUyGusYSZwLP3XA";
const DEFAULT_COLLEGE_FORM = "https://forms.gle/qVdiLYFCyVat9NZ79";

export const BROCHURES: Record<BrochureKey, BrochureConfig> = {
  "ai-schools": {
    key: "ai-schools",
    title: "AI for Schools — Programme Brochure",
    downloadLabel: "Download AI Schools Brochure",
    pdfPath: "/downloads/overviews/ai-schools.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_AI_SCHOOLS_FORM_URL ||
      DEFAULT_SCHOOL_FORM,
    category: "AI · Schools",
    pageRoute: "/ai/schools",
  },
  "ai-colleges": {
    key: "ai-colleges",
    title: "AI for Colleges — Programme Brochure",
    downloadLabel: "Download AI Colleges Brochure",
    pdfPath: "/downloads/overviews/ai-colleges.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_AI_COLLEGES_FORM_URL ||
      DEFAULT_COLLEGE_FORM,
    category: "AI · Colleges",
    pageRoute: "/ai/colleges",
  },
  "finance-schools": {
    key: "finance-schools",
    title: "Financial Literacy for Schools — Programme Overview",
    downloadLabel: "Download School Programme Brochure",
    pdfPath: "/downloads/overviews/finance-schools.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_SCHOOLS_FORM_URL ||
      DEFAULT_SCHOOL_FORM,
    category: "Finance · Schools",
    pageRoute: "/schools",
  },
  "finance-colleges": {
    key: "finance-colleges",
    title: "Financial Literacy for Colleges — Programme Overview",
    downloadLabel: "Download College Programme Brochure",
    pdfPath: "/downloads/overviews/finance-colleges.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_COLLEGES_FORM_URL ||
      DEFAULT_COLLEGE_FORM,
    category: "Finance · Colleges",
    pageRoute: "/colleges",
  },
  "finance-corporate": {
    key: "finance-corporate",
    title: "Corporate Financial Wellness — Programme Overview",
    downloadLabel: "Download Corporate Programme Brochure",
    pdfPath: "/downloads/overviews/finance-corporate.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_CORPORATE_FORM_URL ||
      "https://forms.gle/gTrhfkwr7p7H1Kza9",
    category: "Finance · Corporate",
    pageRoute: "/corporate-financial-wellness",
  },
  "finance-individual": {
    key: "finance-individual",
    title: "Individual & Family Financial Literacy — Programme Overview",
    downloadLabel: "Download Individual & Family Programme Brochure",
    pdfPath: "/downloads/overviews/finance-individual.pdf",
    formUrl:
      process.env.NEXT_PUBLIC_INDIVIDUAL_FORM_URL ||
      "https://forms.gle/eS5pRBLXrrwTF1np7",
    category: "Finance · Individual",
    pageRoute: "/individual-learning",
  },
} as const;

export function getBrochure(key: BrochureKey): BrochureConfig {
  return BROCHURES[key];
}


/** The known fallback forms are for financial literacy, not AI. Only use an
 * explicitly configured, distinct AI form; otherwise send the visitor to email. */
export function hasDedicatedAIForm(key: "ai-schools" | "ai-colleges"): boolean {
  const configured = key === "ai-schools" ? process.env.NEXT_PUBLIC_AI_SCHOOLS_FORM_URL : process.env.NEXT_PUBLIC_AI_COLLEGES_FORM_URL;
  const financeKey = key === "ai-schools" ? "finance-schools" : "finance-colleges";
  const knownDefault = key === "ai-schools" ? DEFAULT_SCHOOL_FORM : DEFAULT_COLLEGE_FORM;
  return !!configured && configured !== knownDefault && configured !== BROCHURES[financeKey].formUrl;
}
