// Small helpers safe to use in both server and browser code (no fs, no Markdown).

export const SITE_TIMEZONE = "Asia/Singapore";

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: SITE_TIMEZONE,
  });
}

// Calendar day (YYYY-MM-DD) of a timestamp, in the site's timezone.
export function dayKey(iso: string | Date) {
  return new Date(iso).toLocaleDateString("en-CA", { timeZone: SITE_TIMEZONE });
}

export function tagSlug(tag: string) {
  return tag.replace(/\s+/g, "-");
}
