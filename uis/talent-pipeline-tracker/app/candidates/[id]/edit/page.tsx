import { Suspense } from "react";
import CandidateForm from "@/app/components/candidate-form";

type EditCandidatePageProps = {
  params: Promise<{ id: string }>;
};

export default function EditCandidatePage(props: EditCandidatePageProps) {
  return (
    <Suspense fallback={<main className="page-shell">Cargando candidatura…</main>}>
      <EditCandidateRoute {...props} />
    </Suspense>
  );
}

async function EditCandidateRoute({ params }: EditCandidatePageProps) {
  const { id } = await params;
  return <CandidateForm candidateId={id} />;
}
