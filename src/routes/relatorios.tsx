import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/relatorios")({
  head: () => ({ meta: [{ title: "Relatórios — SalesFlow" }] }),
  component: () => (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Relatórios</h1>
      <p className="mt-1 text-sm text-muted-foreground">Em breve.</p>
    </div>
  ),
});
