// Preserve the exact JSON value while making the signed transport independent
// of the webhook runtime's Unicode charset. Escape UTF-16 code units separately
// (including surrogate pairs), so JSON.parse reconstructs the original strings.
export function serializeWebhookJson(payload: object): string {
  return JSON.stringify(payload).replace(/[\u007f-\uffff]/g, (codeUnit) =>
    "\\u" + codeUnit.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}
