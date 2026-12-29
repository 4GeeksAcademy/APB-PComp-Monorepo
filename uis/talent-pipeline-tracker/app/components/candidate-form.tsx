"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  createCandidate,
  getCandidate,
  TrackerApiError,
  updateCandidate,
} from "@/lib/tracker-api";
import type { Candidate, CandidateFields } from "@/types/tracker";
import AppShell from "./app-shell";
import { ConfirmModal, ToastNotice, type ToastTone } from "./feedback";

type CandidateFormProps = {
  candidateId?: string;
};

type CandidateFormField = keyof CandidateFields | "application_date";

function validateCandidateField(
  field: CandidateFormField,
  value: string,
): string | undefined {
  const trimmed = value.trim();

  if (field === "full_name" && !trimmed) return "Escribe el nombre completo.";
  if (field === "position" && !trimmed) return "Escribe el puesto.";
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Ingresa un correo electrónico válido (ejemplo: nombre@empresa.com).";
  }
  if (field === "phone" && !/^\+[\d][\d\s()-]{5,}$/.test(trimmed)) {
    return "El teléfono debe incluir código de país (ejemplo: +1 213 555 0147).";
  }
  if (field === "experience_years") {
    const years = Number(trimmed);
    if (!trimmed || !Number.isFinite(years) || years < 0) {
      return "La experiencia debe ser un número igual o mayor que cero.";
    }
  }
  if (field === "application_date" && trimmed) {
    const date = new Date(`${trimmed}T00:00:00`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== trimmed) {
      return "Escribe una fecha válida.";
    }
  }
  if ((field === "linkedin_url" || field === "cv_url") && trimmed) {
    try {
      const url = new URL(trimmed);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return "El enlace debe comenzar por http:// o https://.";
      }
    } catch {
      return "Escribe un enlace válido.";
    }
  }

  return undefined;
}

export default function CandidateForm({ candidateId }: CandidateFormProps) {
  const router = useRouter();
  const [loadResult, setLoadResult] = useState<{
    id: string;
    candidate?: Candidate;
    error?: string;
  }>({ id: "" });
  const [retryCount, setRetryCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [formError, setFormError] = useState("");
  const [createdId, setCreatedId] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [leavePromptOpen, setLeavePromptOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [toast, setToast] = useState<{ tone: ToastTone; message: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<CandidateFormField, string>>
  >({});
  const formRef = useRef<HTMLFormElement>(null);
  const submitLock = useRef(false);

  useEffect(() => {
    if (!candidateId) return;

    const id = candidateId;
    let active = true;
    async function loadCandidate() {
      try {
        const candidate = await getCandidate(id);
        if (active) setLoadResult({ id, candidate });
      } catch (error: unknown) {
        if (active) {
          setLoadResult({
            id,
            error: error instanceof Error ? error.message : "Error al cargar los datos.",
          });
        }
      }
    }

    void loadCandidate();

    return () => {
      active = false;
    };
  }, [candidateId, retryCount]);

  const candidate =
    candidateId && loadResult.id === candidateId ? loadResult.candidate : undefined;
  const loadError =
    candidateId && loadResult.id === candidateId ? loadResult.error : undefined;
  const loading = Boolean(candidateId && loadResult.id !== candidateId);

  useEffect(() => {
    if (!isDirty || submitting) return;

    function warnBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [isDirty, submitting]);

  function validateInput(
    field: CandidateFormField,
    value: string,
    markDirty = false,
  ) {
    if (markDirty) setIsDirty(true);
    const message = validateCandidateField(field, value);
    setFieldErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  }

  function requestNavigation(path: string) {
    if (submitting) return;
    if (isDirty) {
      setPendingPath(path);
      setLeavePromptOpen(true);
      return;
    }
    router.push(path);
  }

  function confirmLeave() {
    const destination = pendingPath;
    formRef.current?.reset();
    setFieldErrors({});
    setFormError("");
    setFeedback("");
    setCreatedId("");
    setIsDirty(false);
    setLeavePromptOpen(false);
    setPendingPath(null);
    if (destination) router.push(destination);
  }

  async function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) return;

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("full_name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const experienceValue = String(formData.get("experience_years") ?? "").trim();
    const experienceYears = Number(experienceValue);
    const errors: Partial<Record<CandidateFormField, string>> = {};

    const fieldsToValidate: CandidateFormField[] = [
      "full_name",
      "email",
      "phone",
      "position",
      "experience_years",
      "linkedin_url",
      "cv_url",
    ];
    if (!candidateId) fieldsToValidate.push("application_date");
    for (const field of fieldsToValidate) {
      const message = validateCandidateField(
        field,
        String(formData.get(field) ?? ""),
      );
      if (message) errors[field] = message;
    }

    setFieldErrors(errors);
    setFormError("");
    setFeedback("");
    if (Object.keys(errors).length > 0) {
      return;
    }

    const fields: CandidateFields = {
      full_name: fullName,
      email,
      phone,
      position,
      linkedin_url: String(formData.get("linkedin_url")).trim() || null,
      cv_url: String(formData.get("cv_url")).trim() || null,
      experience_years: experienceYears,
    };

    submitLock.current = true;
    setSubmitting(true);
    try {
      if (candidateId) {
        await updateCandidate(candidateId, fields);
        setFeedback("Candidatura actualizada.");
        setToast({ tone: "success", message: "Candidatura actualizada." });
      } else {
        const created = await createCandidate(fields);
        setCreatedId(created.id);
        setFeedback("Candidatura registrada.");
        setToast({ tone: "success", message: "Candidatura registrada." });
      }
      setIsDirty(false);
    } catch (error) {
      if (error instanceof TrackerApiError) {
        const knownFields = new Set<CandidateFormField>([
          "full_name",
          "email",
          "phone",
          "position",
          "experience_years",
          "linkedin_url",
          "cv_url",
        ]);
        const apiFieldErrors = Object.fromEntries(
          Object.entries(error.fieldErrors).filter(([field]) => knownFields.has(field as CandidateFormField)),
        ) as Partial<Record<CandidateFormField, string>>;
        setFieldErrors(apiFieldErrors);
        setFormError(
          Object.keys(apiFieldErrors).length ? "" : error.message,
        );
        setToast({ tone: "error", message: error.message });
      } else {
        setFormError(
          error instanceof Error ? error.message : "No se pudo guardar la candidatura.",
        );
        setToast({
          tone: "error",
          message: error instanceof Error ? error.message : "No se pudo guardar la candidatura.",
        });
      }
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <AppShell onNavigate={requestNavigation}>
      <main className="page-shell form-page">
        {toast && (
          <ToastNotice
            tone={toast.tone}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
        <p className="breadcrumb">
          <Link href="/">Candidaturas</Link>
          <span aria-hidden="true"> / </span>
          {candidateId ? "Editar" : "Nueva candidatura"}
        </p>
        <section className="form-heading">
          <div>
            <p className="eyebrow">Proceso de selección · Zaragoza</p>
            <h1>{candidateId ? "Editar candidatura" : "Registrar candidatura"}</h1>
            <p>Asistente de Dirección</p>
          </div>
        </section>

        {loading && <p aria-live="polite">Cargando datos de la candidatura…</p>}
        {loadError && (
          <div className="notice notice-error" role="alert">
            <p>No se pudieron cargar los datos. {loadError}</p>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Reintentar
            </button>
          </div>
        )}

        {(!candidateId || candidate) && (
          <form
            ref={formRef}
            className="form-panel candidate-form"
            onSubmit={submitForm}
            noValidate
          >
            <div className="form-grid">
              <label className="form-field">
                <span>Nombre completo *</span>
                <input
                  name="full_name"
                  required
                  defaultValue={candidate?.full_name ?? ""}
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.full_name)}
                  aria-describedby={fieldErrors.full_name ? "full_name-error" : undefined}
                  onChange={(event) => validateInput("full_name", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("full_name", event.currentTarget.value)}
                />
                {fieldErrors.full_name && <span id="full_name-error" className="form-error" role="alert">{fieldErrors.full_name}</span>}
              </label>
              <label className="form-field">
                <span>Email *</span>
                <input
                  name="email"
                  type="email"
                  required
                  defaultValue={candidate?.email ?? ""}
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  onChange={(event) => validateInput("email", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("email", event.currentTarget.value)}
                />
                {fieldErrors.email && <span id="email-error" className="form-error" role="alert">{fieldErrors.email}</span>}
              </label>
              <label className="form-field">
                <span>Teléfono *</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  defaultValue={candidate?.phone ?? ""}
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                  onChange={(event) => validateInput("phone", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("phone", event.currentTarget.value)}
                />
                {fieldErrors.phone && <span id="phone-error" className="form-error" role="alert">{fieldErrors.phone}</span>}
              </label>
              <label className="form-field">
                <span>Puesto *</span>
                <input
                  name="position"
                  required
                  defaultValue={candidate?.position ?? "Asistente de Dirección"}
                  aria-invalid={Boolean(fieldErrors.position)}
                  aria-describedby={fieldErrors.position ? "position-error" : undefined}
                  onChange={(event) => validateInput("position", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("position", event.currentTarget.value)}
                />
                {fieldErrors.position && <span id="position-error" className="form-error" role="alert">{fieldErrors.position}</span>}
              </label>
              <label className="form-field">
                <span>Años de experiencia *</span>
                <input
                  name="experience_years"
                  type="number"
                  min="0"
                  step="any"
                  required
                  defaultValue={candidate?.experience_years ?? ""}
                  aria-invalid={Boolean(fieldErrors.experience_years)}
                  aria-describedby={fieldErrors.experience_years ? "experience_years-error" : undefined}
                  onChange={(event) => validateInput("experience_years", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("experience_years", event.currentTarget.value)}
                />
                {fieldErrors.experience_years && <span id="experience_years-error" className="form-error" role="alert">{fieldErrors.experience_years}</span>}
              </label>
              <label className="form-field">
                <span>Enlace de LinkedIn</span>
                <input
                  name="linkedin_url"
                  type="url"
                  defaultValue={candidate?.linkedin_url ?? ""}
                  placeholder="https://…"
                  aria-invalid={Boolean(fieldErrors.linkedin_url)}
                  aria-describedby={fieldErrors.linkedin_url ? "linkedin_url-error" : undefined}
                  onChange={(event) => validateInput("linkedin_url", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("linkedin_url", event.currentTarget.value)}
                />
                {fieldErrors.linkedin_url && <span id="linkedin_url-error" className="form-error" role="alert">{fieldErrors.linkedin_url}</span>}
              </label>
              <label className="form-field form-field-wide">
                <span>Enlace al CV</span>
                <input
                  name="cv_url"
                  type="url"
                  defaultValue={candidate?.cv_url ?? ""}
                  placeholder="https://…"
                  aria-invalid={Boolean(fieldErrors.cv_url)}
                  aria-describedby={fieldErrors.cv_url ? "cv_url-error" : undefined}
                  onChange={(event) => validateInput("cv_url", event.currentTarget.value, true)}
                  onBlur={(event) => validateInput("cv_url", event.currentTarget.value)}
                />
                {fieldErrors.cv_url && <span id="cv_url-error" className="form-error" role="alert">{fieldErrors.cv_url}</span>}
              </label>
              {!candidateId && (
                <label className="form-field">
                  <span>Fecha de candidatura (referencia local, opcional)</span>
                  <input
                    name="application_date"
                    type="date"
                    aria-invalid={Boolean(fieldErrors.application_date)}
                    aria-describedby={fieldErrors.application_date ? "application_date-error" : "application_date-help"}
                    onChange={(event) => validateInput("application_date", event.currentTarget.value, true)}
                    onBlur={(event) => validateInput("application_date", event.currentTarget.value)}
                  />
                  {fieldErrors.application_date && <span id="application_date-error" className="form-error" role="alert">{fieldErrors.application_date}</span>}
                  <span id="application_date-help" className="field-help">La API asigna su propia fecha de registro.</span>
                </label>
              )}
            </div>

            {formError && <p className="form-error" role="alert">{formError}</p>}
            {feedback && (
              <div className="success-notice" role="status">
                <p>{feedback}</p>
                {createdId && <Link href={`/candidates/${encodeURIComponent(createdId)}`}>Abrir candidatura</Link>}
              </div>
            )}

            <div className="form-actions">
              <button
                className="button button-secondary"
                type="button"
                disabled={submitting}
                onClick={() => requestNavigation(candidateId ? `/candidates/${encodeURIComponent(candidateId)}` : "/")}
              >
                Cancelar
              </button>
              <button className="button button-primary" type="submit" disabled={submitting}>
                {submitting ? "Guardando…" : candidateId ? "Guardar cambios" : "Registrar candidatura"}
              </button>
            </div>
          </form>
        )}
        {leavePromptOpen && (
          <ConfirmModal
            title="¿Salir sin guardar?"
            description="Tienes cambios sin guardar. Si sales ahora, se perderán."
            confirmLabel="Salir sin guardar"
            busyLabel="Saliendo…"
            onCancel={() => {
              setLeavePromptOpen(false);
              setPendingPath(null);
            }}
            onConfirm={confirmLeave}
          />
        )}
      </main>
    </AppShell>
  );
}
