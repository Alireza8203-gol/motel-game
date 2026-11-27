import type { CampaignCheckpoint } from "@/types/campaign";

const KEY = "sunshine-motel:checkpoint:v1";

// Async on purpose: in Phase 9 the inside moves to IndexedDB and callers stay the same.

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
    if (!isStoredCheckpoint(data)) return null;
    // Checkpoints saved before Customer Mode existed have no mode
    return {
      ...data,
      mode: data.mode === "customer" ? "customer" : "receptionist",
    };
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

type StoredCheckpoint = Omit<CampaignCheckpoint, "mode"> & { mode?: unknown };

function isStoredCheckpoint(value: unknown): value is StoredCheckpoint {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<StoredCheckpoint>;
  return (
    Number.isInteger(candidate.nextDayIndex) &&
    Array.isArray(candidate.outcomes)
  );
}
