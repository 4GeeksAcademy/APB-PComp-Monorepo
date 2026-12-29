"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  createCandidateNote,
  deleteCandidate,
  deleteCandidateNote,
  getCandidate,
  getCandidateNotes,
  patchCandidate,
} from "@/lib/tracker-api";
import {
  candidateStages,
  candidateStatuses,
  type Candidate,
  type CandidateNotesResponse,
  type CandidateStage,
  type CandidateStatus,
} from "@/types/tracker";
import AppShell from "./app-shell";
import { ConfirmModal, ToastNotice, type ToastTone } from "./feedback";
import { stageLabels, statusLabels } from "../status-labels";

function displayDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "No disponible"
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" }).format(date);
}

function DetailLink({ href, children }: { href: string | null; children: string }) {
  if (!href) return <span>No indicado</span>;

  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function CandidateDetail({ id }: { id: string }) {
  const router = useRouter();
  const [candidateResult, setCandidateResult] = useState<{
    id: string;
    data?: Candidate;
    error?: string;
  }>({ id: "" });
  const [notesResult, setNotesResult] = useState<{
    id: string;
    data?: CandidateNotesResponse;
    error?: string;
  }>({ id: "" });
  const [retryCount, setRetryCount] = useState(0);
  const [pendingField, setPendingField] = useState<"status" | "stage" | null>(null);
  const [noteText, setNoteText] = useState("");
  const [notePending, setNotePending] = useState(false);
  const [pendingNoteId, setPendingNoteId] = useState<string | null>(null);
  const [noteError, setNoteError] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePending, setDeletePending] = useState(false);
  const [toast, setToast] = useState<{ tone: ToastTone; message: string } | null>(null);
  const deleteLock = useRef(false);

  useEffect(() => {
    let active = true;
    async function loadCandidate() {
      try {
        const data = await getCandidate(id);
        if (active) setCandidateResult({ id, data });
      } catch (error: unknown) {
        if (active) {
          setCandidateResult({
            id,
            error: error instanceof Error ? error.message : "Error al cargar la candidatura.",
          });
        }
      }
    }

    void loadCandidate();

    return () => {
      active = false;
    };
  }, [id, retryCount]);

  useEffect(() => {
    let active = true;
    async function loadNotes() {
      try {
        const data = await getCandidateNotes(id);
        if (active) setNotesResult({ id, data });
      } catch (error: unknown) {
        if (active) {
          setNotesResult({
            id,
            error: error instanceof Error ? error.message : "Error al cargar las notas.",
          });
        }
      }
    }

    void loadNotes();

    return () => {
      active = false;
    };
  }, [id, retryCount]);

  const candidate = candidateResult.id === id ? candidateResult.data : undefined;
  const candidateError = candidateResult.id === id ? candidateResult.error : undefined;
  const candidateLoading = candidateResult.id !== id;
  const notes = notesResult.id === id ? notesResult.data?.data ?? [] : [];
  const notesError = notesResult.id === id ? notesResult.error : undefined;
  const notesLoading = notesResult.id !== id;

  async function refreshNotes() {
    const data = await getCandidateNotes(id);
    setNotesResult({ id, data });
  }

  async function updateField(field: "status" | "stage", value: string) {
    if (!candidate) return;
    setPendingField(field);

    try {
      const updated = await patchCandidate(
        id,
        field === "status"
          ? { status: value as CandidateStatus }
          : { stage: value as CandidateStage },
      );
      setCandidateResult({ id, data: updated });
      setToast({
        tone: "success",
        message: field === "status" ? "Estado actualizado." : "Etapa actualizada.",
      });
    } catch (error) {
      setToast({
        tone: "error",
        message: error instanceof Error ? error.message : "No se pudo actualizar la candidatura.",
      });
    } finally {
      setPendingField(null);
    }
  }

  async function addNote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = noteText.trim();
    if (!content) return;

    setNotePending(true);
    setNoteError("");
    try {
      await createCandidateNote(id, { content });
      await refreshNotes();
      setNoteText("");
      setToast({ tone: "success", message: "Nota añadida." });
    } catch (error) {
      setNoteError(error instanceof Error ? error.message : "No se pudo añadir la nota.");
      setToast({
        tone: "error",
        message: error instanceof Error ? error.message : "No se pudo añadir la nota.",
      });
    } finally {
      setNotePending(false);
    }
  }

  async function removeNote(noteId: string) {
    setNotePending(true);
    setPendingNoteId(noteId);
    setNoteError("");
    try {
      await deleteCandidateNote(id, noteId);
      await refreshNotes();
      setToast({ tone: "success", message: "Nota eliminada." });
    } catch (error) {
      setNoteError(error instanceof Error ? error.message : "No se pudo eliminar la nota.");
      setToast({
        tone: "error",
        message: error instanceof Error ? error.message : "No se pudo eliminar la nota.",
      });
    } finally {
      setNotePending(false);
      setPendingNoteId(null);
    }
  }

  async function removeCandidate() {
    if (deleteLock.current) return;
    deleteLock.current = true;
    setDeletePending(true);
    try {
      await deleteCandidate(id);
      router.push("/?notice=candidate-deleted");
    } catch (error) {
      setDeleteOpen(false);
      setToast({
        tone: "error",
        message: error instanceof Error ? error.message : "No se pudo eliminar la candidatura.",
      });
    } finally {
      deleteLock.current = false;
      setDeletePending(false);
    }
  }

  return (
    <AppShell>
      <main className="page-shell">
        {toast && (
          <ToastNotice
            tone={toast.tone}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
        <p className="breadcrumb"><Link href="/">Candidaturas</Link><span aria-hidden="true"> / </span>Detalle</p>
        {candidateLoading && <p aria-live="polite">Cargando candidatura…</p>}
        {candidateError && (
          <div className="notice notice-error" role="alert">
            <p>No se pudo cargar la candidatura. {candidateError}</p>
            <button className="button button-secondary" type="button" onClick={() => setRetryCount((count) => count + 1)}>
              Reintentar
            </button>
          </div>
        )}
        {candidate && (
          <>
            <section className="detail-title">
              <div>
                <p className="eyebrow">Asistente de Dirección · Zaragoza</p>
                <h1>{candidate.full_name}</h1>
                <p>{candidate.email}</p>
              </div>
              <div className="detail-actions">
                <Link className="button button-secondary" href={`/candidates/${encodeURIComponent(id)}/edit`}>
                  Editar datos
                </Link>
                <button
                  className="button button-danger"
                  type="button"
                  disabled={pendingField !== null || notePending || deletePending}
                  onClick={() => setDeleteOpen(true)}
                >
                  Eliminar candidatura
                </button>
              </div>
            </section>

            <section className="detail-panel detail-summary" aria-label="Datos de la candidatura">
              <div className="detail-field">
                <span>Puesto</span>
                <strong>{candidate.position}</strong>
              </div>
              <label className="detail-field">
                <span>Estado</span>
                <select
                  value={candidate.status}
                  disabled={pendingField !== null || notePending || deletePending}
                  onChange={(event) => updateField("status", event.target.value)}
                >
                  {candidateStatuses.map((status) => (
                    <option key={status} value={status}>{statusLabels[status]}</option>
                  ))}
                </select>
              </label>
              <label className="detail-field">
                <span>Etapa</span>
                <select
                  value={candidate.stage}
                  disabled={pendingField !== null || notePending || deletePending}
                  onChange={(event) => updateField("stage", event.target.value)}
                >
                  {candidateStages.map((stage) => (
                    <option key={stage} value={stage}>{stageLabels[stage]}</option>
                  ))}
                </select>
              </label>
              <div className="detail-field">
                <span>Último cambio</span>
                <strong>{displayDate(candidate.updated_at)}</strong>
              </div>
              {pendingField && (
                <p className="inline-feedback" role="status">
                  Actualizando {pendingField === "status" ? "estado" : "etapa"}…
                </p>
              )}
            </section>

            <section className="detail-panel detail-fields" aria-labelledby="candidate-data-title">
              <h2 id="candidate-data-title">Datos de contacto y experiencia</h2>
              <dl className="detail-grid">
                <div><dt>Nombre completo</dt><dd>{candidate.full_name}</dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${candidate.email}`}>{candidate.email}</a></dd></div>
                <div><dt>Teléfono</dt><dd><a href={`tel:${candidate.phone}`}>{candidate.phone}</a></dd></div>
                <div><dt>Puesto</dt><dd>{candidate.position}</dd></div>
                <div><dt>Años de experiencia</dt><dd>{candidate.experience_years}</dd></div>
                <div><dt>Fecha de candidatura</dt><dd>{displayDate(candidate.applied_at)}</dd></div>
                <div><dt>LinkedIn</dt><dd><DetailLink href={candidate.linkedin_url}>Abrir perfil</DetailLink></dd></div>
                <div><dt>CV</dt><dd><DetailLink href={candidate.cv_url}>Abrir CV</DetailLink></dd></div>
                <div>
                  <dt>Notas registradas</dt>
                  <dd>{notesResult.data?.meta.total ?? candidate.notes_count}</dd>
                </div>
                <div><dt>Última actualización</dt><dd>{displayDate(candidate.updated_at)}</dd></div>
              </dl>
            </section>

            <section className="detail-panel notes-panel" aria-labelledby="notes-title">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Uso interno</p>
                  <h2 id="notes-title">Notas de seguimiento</h2>
                </div>
                <span className="note-count">
                  {notesResult.data?.meta.total ?? notes.length}
                </span>
              </div>
              <form className="note-form" onSubmit={addNote}>
                <label htmlFor="candidate-note">Añadir nota</label>
                <textarea
                  id="candidate-note"
                  value={noteText}
                  onChange={(event) => setNoteText(event.target.value)}
                  required
                  rows={3}
                />
                <button className="button button-primary" type="submit" disabled={notePending || !noteText.trim()}>
                  {notePending ? "Guardando…" : "Añadir nota"}
                </button>
              </form>
              {noteError && <p className="form-error" role="alert">{noteError}</p>}
              {notesLoading && <p aria-live="polite">Cargando notas…</p>}
              {notesError && (
                <div className="notice notice-error" role="alert">
                  <p>No se pudieron cargar las notas. {notesError}</p>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => setRetryCount((count) => count + 1)}
                  >
                    Reintentar
                  </button>
                </div>
              )}
              {!notesLoading && !notesError && notes.length === 0 && <p className="empty-note">Todavía no hay notas.</p>}
              {!notesLoading && notes.length > 0 && (
                <ul className="notes-list">
                  {notes.map((note) => (
                    <li key={note.id}>
                      <div>
                        <time dateTime={note.created_at}>{displayDate(note.created_at)}</time>
                        <p>{note.content}</p>
                      </div>
                      <button className="button button-quiet" type="button" disabled={notePending} onClick={() => removeNote(note.id)}>
                        {pendingNoteId === note.id ? "Eliminando…" : "Eliminar"}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
        {deleteOpen && (
          <ConfirmModal
            title="Eliminar candidatura"
            description="Esta acción eliminará la candidatura y sus datos asociados. ¿Quieres continuar?"
            confirmLabel="Eliminar candidatura"
            busyLabel="Eliminando…"
            busy={deletePending}
            destructive
            onCancel={() => setDeleteOpen(false)}
            onConfirm={removeCandidate}
          />
        )}
      </main>
    </AppShell>
  );
}