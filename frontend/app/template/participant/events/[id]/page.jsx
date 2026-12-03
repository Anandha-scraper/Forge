import ParticipantEventDetail from "@/src/features/template-preview/pages/participant/ParticipantEventDetail";
import { templateContent } from "@/src/features/template-preview/data/template-content";

export function generateStaticParams() {
  return templateContent.events.map(({ id }) => ({ id }));
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ParticipantEventDetail eventId={id} />;
}
