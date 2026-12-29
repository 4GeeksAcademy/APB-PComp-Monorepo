"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getCandidates } from "@/lib/tracker-api";
import {
  candidateStages,
  candidateStatuses,
  type CandidateListResponse,
  type CandidateStage,
  type CandidateStatus,
} from "@/types/tracker";
import AppShell from "./app-shell";
import { ToastNotice } from "./feedback";
import { stageLabels, statusLabels } from "../status-labels";

function asStatus(value: string | null): CandidateStatus | undefined {
  return candidateStatuses.find((status) => status === value);
}

function asStage(value: string | null): CandidateStage | undefined {
  return candidateStages.find((stage) => stage === value);
}

function formatStatus(value: CandidateStatus): string {
  return statusLabels[value] ?? "Estado no disponible";
}

function formatStage(value: CandidateStage): string {
  return stageLabels[value] ?? "Etapa no disponible";
}

function CandidateSearchBox({ value }: { value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [draftState, setDraftState] = useState({ value, draft: value });
  const draft = draftState.value === value ? draftState.draft : value;

  useEffect(() => {
    if (draft === value) return;

    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (draft.trim()) params.set("search", draft.trim());
      else params.delete("search");
      params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, 300);

    return () => window.clearTimeout(timer);
  }, [draft, value, searchParams, router, pathname]);

  return (
    <label className="search-field">
      <span>Buscar por nombre o email</span>
      <input
        type="search"
        value={draft}
        onChange={(event) =>
          setDraftState({ value, draft: event.target.value })
        }
        placeholder="Nombre o correo electrónico"
      />
    </label>
  );
}

export default function CandidateList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const status = asStatus(searchParams.get("status"));
  const stage = asStage(searchParams.get("stage"));
  const search = searchParams.get("search") ?? "";
  const candidateDeleted = searchParams.get("notice") === "candidate-deleted";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const [clearVersion, setClearVersion] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const requestKey = JSON.stringify({ status, stage, search, page, retryCount });
  const [requestResult, setRequestResult] = useState<{
    key: string;
    data?: CandidateListResponse;
    error?: string;
  }>({ key: "" });

  useEffect(() => {
    let active = true;

    async function loadCandidates() {
      try {
        const response = await getCandidates({
          status,
          stage,
          search,
          page,
          limit: 20,
        });
        if (active) setRequestResult({ key: requestKey, data: response });
      } catch (requestError: unknown) {
        if (active) {
          setRequestResult({
            key: requestKey,
            error:
              requestError instanceof Error
                ? requestError.message
                : "No se pudieron cargar las candidaturas.",
          });
        }
      }
    }

    void loadCandidates();

    return () => {
      active = false;
    };
  }, [status, stage, search, page, requestKey]);

  const loading = requestResult.key !== requestKey;
  const results =
    requestResult.key === requestKey ? requestResult.data ?? null : null;
  const error = requestResult.key === requestKey ? requestResult.error : null;

  function updateQuery(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.set("page", "1");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  function changePage(nextPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(nextPage));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function clearFilters() {
    setClearVersion((version) => version + 1);
    router.replace(pathname, { scroll: false });
  }

  function clearNotice() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("notice");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const totalPages = results
    ? Math.max(1, Math.ceil(results.total / results.limit))
    : 1;

  return (
    <AppShell>
      <main className="page-shell listing-shell">
        {candidateDeleted && (
          <ToastNotice
            tone="success"
            message="Candidatura eliminada."
            onClose={clearNotice}
          />
        )}
        <section className="page-heading">
          <div>
            <p className="eyebrow">Proceso de selección · Zaragoza</p>
            <h1>Candidaturas</h1>
            <p className="heading-description">Asistente de Dirección</p>
          </div>
          <Link className="button button-primary" href="/candidates/new">
            <span aria-hidden="true">+</span>
            Nueva candidatura
          </Link>
        </section>

        <section className="filters" aria-label="Buscar y filtrar candidaturas">
          <CandidateSearchBox key={clearVersion} value={search} />
          <label>
            <span>Estado</span>
            <select
              value={status ?? ""}
              onChange={(event) => updateQuery("status", event.target.value)}
            >
              <option value="">Todos</option>
              {candidateStatuses.map((value) => (
                <option key={value} value={value}>
                  {formatStatus(value)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Etapa</span>
            <select
              value={stage ?? ""}
              onChange={(event) => updateQuery("stage", event.target.value)}
            >
              <option value="">Todas</option>
              {candidateStages.map((value) => (
                <option key={value} value={value}>
                  {formatStage(value)}
                </option>
              ))}
            </select>
          </label>
          <button
            className="button button-quiet clear-filters"
            type="button"
            onClick={clearFilters}
          >
            Limpiar
          </button>
        </section>

        <section className="list-section" aria-busy={loading}>
          <div className="list-heading">
            <h2>Pipeline</h2>
            <p aria-live="polite">
              {loading
                ? "Cargando candidaturas…"
                : results
                  ? `${results.total} ${results.total === 1 ? "candidatura" : "candidaturas"}`
                  : ""}
            </p>
          </div>

          {error && (
            <div className="notice notice-error" role="alert">
              <p>No se pudo cargar el listado. {error}</p>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
              >
                Reintentar
              </button>
            </div>
          )}

          {!error && !loading && results?.data.length === 0 && (
            <div className="empty-state">
              <h3>No hay candidaturas para estos filtros</h3>
              <p>Prueba otros criterios o registra una candidatura.</p>
              <Link className="button button-secondary" href="/candidates/new">
                Registrar candidatura
              </Link>
            </div>
          )}

          {results && results.data.length > 0 && (
            <div className="table-wrap">
              <table className="candidate-table">
                <thead>
                  <tr>
                    <th scope="col">Candidatura</th>
                    <th scope="col">Puesto</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Etapa</th>
                    <th scope="col">
                      <span className="sr-only">Abrir detalle</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.data.map((candidate) => (
                    <tr key={candidate.id}>
                      <th scope="row">
                        <Link
                          className="candidate-link"
                          href={`/candidates/${encodeURIComponent(candidate.id)}`}
                        >
                          {candidate.full_name}
                        </Link>
                        <span className="candidate-email">{candidate.email}</span>
                      </th>
                      <td>{candidate.position}</td>
                      <td>
                        <span className={`status-label status-${candidate.status}`}>
                          {formatStatus(candidate.status)}
                        </span>
                      </td>
                      <td>{formatStage(candidate.stage)}</td>
                      <td>
                        <Link
                          className="row-action"
                          href={`/candidates/${encodeURIComponent(candidate.id)}`}
                          aria-label={`Ver candidatura de ${candidate.full_name}`}
                        >
                          Ver <span aria-hidden="true">→</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {results && totalPages > 1 && (
            <nav className="pagination" aria-label="Paginación de candidaturas">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1 || loading}
              >
                Anterior
              </button>
              <span>
                Página {page} de {totalPages}
              </span>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= totalPages || loading}
              >
                Siguiente
              </button>
            </nav>
          )}
        </section>
      </main>
    </AppShell>
  );
}
