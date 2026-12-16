import { sectionLabel, sectionOptionLabel } from "../spring/schedule";

export type CohortStudent = {
  username: string;
  email?: string;
  sectionId?: string;
};

export function studentSuggestions(query: string, rows: CohortStudent[], limit = 8): { matches: CohortStudent[]; empty: boolean } {
  const q = query.trim().toLowerCase();
  if (!q) return { matches: [], empty: false };
  const ranked = rows.flatMap((row) => {
    const fields = [row.username, row.email || "", row.sectionId || "", sectionLabel(row.sectionId), sectionOptionLabel(row.sectionId)];
    const hay = fields.map((field) => field.toLowerCase());
    const prefix = hay.some((field) => field.startsWith(q));
    const within = hay.some((field) => field.includes(q));
    if (!prefix && !within) return [];
    return [{ row, rank: prefix ? 0 : 1 }];
  });
  ranked.sort((a, b) => a.rank - b.rank || a.row.username.localeCompare(b.row.username));
  return { matches: ranked.slice(0, limit).map((item) => item.row), empty: ranked.length === 0 };
}
