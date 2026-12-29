import type {
  Candidate,
  CandidateFields,
  CandidateListFilters,
  CandidateListResponse,
  CandidateNoteCreate,
  CandidateNotesResponse,
  CandidatePatch,
} from "@/types/tracker";

const API_BASE_URL = "https://playground.4geeks.com/tracker/api/v1";

export class TrackerApiError extends Error {
  constructor(
    message: string,
    readonly fieldErrors: Record<string, string>,
  ) {
    super(message);
    this.name = "TrackerApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    const details =
      body && typeof body === "object" && "detail" in body
        ? (body as { detail: unknown }).detail
        : null;
    const fieldErrors: Record<string, string> = {};

    if (Array.isArray(details)) {
      for (const detail of details) {
        if (!detail || typeof detail !== "object" || !("loc" in detail)) continue;
        const location = (detail as { loc: unknown }).loc;
        const field = Array.isArray(location)
          ? location.findLast((part) => typeof part === "string")
          : undefined;
        if (typeof field === "string") {
          fieldErrors[field] = "La API no aceptó este valor; revísalo.";
        }
      }
    }

    throw new TrackerApiError(
      Object.keys(fieldErrors).length
        ? "Revisa los campos indicados."
        : `La API respondió con el estado ${response.status}.`,
      fieldErrors,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const responseText = await response.text();
  return responseText ? (JSON.parse(responseText) as T) : (undefined as T);
}

export function getCandidates(
  filters: CandidateListFilters,
): Promise<CandidateListResponse> {
  const params = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
  });

  if (filters.status) params.set("status", filters.status);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.search?.trim()) params.set("search", filters.search.trim());

  return request<CandidateListResponse>(`/records?${params.toString()}`);
}

export function getCandidate(id: string): Promise<Candidate> {
  return request<Candidate>(`/records/${encodeURIComponent(id)}`);
}

export function getCandidateNotes(
  id: string,
): Promise<CandidateNotesResponse> {
  return request<CandidateNotesResponse>(
    `/records/${encodeURIComponent(id)}/notes`,
  );
}

export function createCandidate(
  fields: CandidateFields,
): Promise<Candidate> {
  return request<Candidate>("/records", {
    method: "POST",
    body: JSON.stringify(fields),
  });
}

export function updateCandidate(
  id: string,
  fields: CandidateFields,
): Promise<Candidate> {
  return request<Candidate>(`/records/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(fields),
  });
}

export function deleteCandidate(id: string): Promise<void> {
  return request<void>(`/records/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function patchCandidate(
  id: string,
  changes: CandidatePatch,
): Promise<Candidate> {
  return request<Candidate>(`/records/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function createCandidateNote(
  id: string,
  note: CandidateNoteCreate,
): Promise<void> {
  return request<void>(`/records/${encodeURIComponent(id)}/notes`, {
    method: "POST",
    body: JSON.stringify(note),
  });
}

export function deleteCandidateNote(
  id: string,
  noteId: string,
): Promise<void> {
  return request<void>(
    `/records/${encodeURIComponent(id)}/notes/${encodeURIComponent(noteId)}`,
    { method: "DELETE" },
  );
}
