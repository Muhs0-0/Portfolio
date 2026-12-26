/** "https://www.example.com/path" → "example.com" */
export function hostname(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
