import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="py-24" aria-busy="true" aria-label="Loading">
      <div className="mx-auto max-w-2xl animate-pulse space-y-4">
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-10 w-3/4 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-5/6 rounded bg-muted" />
      </div>
    </Container>
  );
}
