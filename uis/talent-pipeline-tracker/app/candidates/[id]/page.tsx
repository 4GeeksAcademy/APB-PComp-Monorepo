import { Suspense } from "react";
import CandidateDetail from "@/app/components/candidate-detail";

type CandidateDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default function CandidateDetailPage(props: CandidateDetailPageProps) {
  return (
    <Suspense fallback={<main className="page-shell">Cargando candidatura…</main>}>
      <CandidateDetailRoute {...props} />
    </Suspense>
  );
}

async function CandidateDetailRoute({ params }: CandidateDetailPageProps) {
  const { id } = await params;
  return <CandidateDetail id={id} />;
}