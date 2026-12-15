const HST = "Pacific/Honolulu";

function parts(iso: string): Record<string, string> | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const list = new Intl.DateTimeFormat("en-US", {
    timeZone: HST,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const out: Record<string, string> = {};
  for (const part of list) out[part.type] = part.value;
  return out;
}

/** Calendar value for a stored timestamp, shown as Hawaii time. */
export function isoToHstInput(iso: string): string {
  if (!iso) return "";
  const got = parts(iso);
  if (!got?.year) return "";
  return `${got.year}-${got.month}-${got.day}T${got.hour}:${got.minute}`;
}

/** Stored timestamp from a calendar value that means Hawaii time. */
export function hstInputToIso(value: string): string {
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!match) return "";
  const iso = `${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:00-10:00`;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString();
}

export function formatHstLabel(iso: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const label = new Intl.DateTimeFormat("en-US", {
    timeZone: HST,
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  return `${label} HST`;
}
