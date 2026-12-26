/** Serialize schema data safely inside an HTML script element. */
export function serializeJsonLd(value: unknown):string {
  return (JSON.stringify(value) ?? "null").replace(/[<>&\u2028\u2029]/g,char =>
    "\\u"+char.charCodeAt(0).toString(16).padStart(4,"0"));
}
