import type { CampaignCheckpoint } from "@/types/campaign";

const KEY = "sunshine-motel:checkpoint:v1";

// These are async on purpose. In Phase 9 the inside moves to IndexedDB,
// and nothing that calls them has to change.

export async function saveCheckpoint(
  checkpoint: CampaignCheckpoint,
): Promise<void> {
  try {
    localStorage.setItem(KEY, JSON.stringify(checkpoint));
  } catch {
    // Storage can be blocked or full. The game still works without saving.
  }
}

export async function loadCheckpoint(): Promise<CampaignCheckpoint | null> {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    return isCheckpoint(data) ? data : null;
  } catch {
    return null;
  }
}

export async function clearCheckpoint(): Promise<void> {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

function isCheckpoint(value: unknown): value is CampaignCheckpoint {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<CampaignCheckpoint>;
  return (
    Number.isInteger(candidate.nextDayIndex) &&
    Array.isArray(candidate.outcomes)
  );
}
