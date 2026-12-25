/**
 * Lightweight file screening, not malware detection, PDF parsing, or sanitization.
 * Binary/object streams may conceal active objects; treat all accepted files as
 * untrusted and scan them in an approved, privacy-preserving recruitment workflow.
 */
export function hasAcceptedPdfSignature(buffer: Buffer, extension: string): boolean {
  if (extension !== "pdf" || buffer.length < 20) return false;
  if (!/^%PDF-\d\.\d/.test(buffer.subarray(0, 16).toString("ascii"))) return false;
  const raw = buffer.toString("latin1");
  if (!/%%EOF\s*$/.test(raw)) return false;
  // PDF name objects can spell characters as #xx; normalize only after /.
  // This still cannot inspect compressed or encrypted content comprehensively.
  const disallowed = new Set([
    "JavaScript", "JS", "Launch", "EmbeddedFile", "RichMedia", "OpenAction",
    "AA", "Encrypt", "XFA", "SubmitForm", "ImportData", "GoToR",
  ]);
  for (const [name] of raw.matchAll(/\/[^\s<>()[\]{}%/]+/g)) {
    const decoded = name.slice(1).replace(/#([0-9a-f]{2})/gi, (_, hex) =>
      String.fromCharCode(Number.parseInt(hex, 16)));
    if (disallowed.has(decoded)) return false;
  }
  return true;
}
