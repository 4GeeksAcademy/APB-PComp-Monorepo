export const candidateStatuses = [
  "received",
  "in_progress",
  "selected",
  "discarded",
] as const;

export const candidateStages = [
  "pending",
  "review",
  "personal_interview",
  "technical_interview",
  "offer_presented",
] as const;

export type CandidateStatus = (typeof candidateStatuses)[number];
export type CandidateStage = (typeof candidateStages)[number];

export type CandidateFields = {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  linkedin_url: string | null;
  cv_url: string | null;
  experience_years: number;
};

export type Candidate = CandidateFields & {
  id: string;
  status: CandidateStatus;
  stage: CandidateStage;
  notes_count: number;
  applied_at: string;
  updated_at: string;
};

export type CandidateNote = {
  id: string;
  record_id: string;
  content: string;
  created_at: string;
};

export type CandidateListItem = Candidate & {
  notes?: CandidateNote[];
};

export type CandidateListResponse = {
  total: number;
  page: number;
  limit: number;
  data: CandidateListItem[];
};

export type CandidateNotesResponse = {
  data: CandidateNote[];
  meta: {
    total: number;
  };
};

export type CandidatePatch = {
  status?: CandidateStatus | null;
  stage?: CandidateStage | null;
};

export type CandidateNoteCreate = {
  content: string;
};

export type CandidateListFilters = {
  status?: CandidateStatus;
  stage?: CandidateStage;
  search?: string;
  page: number;
  limit: number;
};
