import { Suspense } from "react";
import CandidateList from "@/app/components/candidate-list";

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="page-shell" aria-live="polite">
          Cargando candidaturas…
        </main>
      }
    >
      <CandidateList />
    </Suspense>
  );
}
