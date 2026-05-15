import { useState, useMemo } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Search, Plus, Users, Star, DollarSign, AlertTriangle,
  LayoutGrid, List, MoreVertical, ChevronLeft, ChevronRight, Eye,
} from "lucide-react";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  clientes as initialClientes, initials, statusLabel, statusClasses, fmtBRL,
  type ClienteStatus, type Cliente,
} from "@/components/clientes/data";
import { NewClienteDrawer } from "@/components/clientes/NewClienteDrawer";
import { ClienteDetailsDrawer } from "@/components/clientes/ClienteDetailsDrawer";

export const Route = createFileRoute("/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes — SalesFlow" },
      { name: "description", content: "Gerencie todos os seus clientes em um só lugar." },
    ],
  }),
  component: ClientesPage,
});

type View = "table" | "cards";

function ClientesPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Todos");
  const [owner, setOwner] = useState("Todos");
  const [sort, setSort] = useState("Mais recente");
  const [view, setView] = useState<View>("table");
  const [createOpen, setCreateOpen] = useState(false);
  const [details, setDetails] = useState<Cliente | null>(null);
  const navigate = useNavigate();
  const openDetails = (c: Cliente) => setDetails(c);
  const [extras, setExtras] = useState<Cliente[]>([]);
  const clientes = useMemo(() => [...extras, ...initialClientes], [extras]);

  const filtered = useMemo(() => {
    let list = clientes.filter((c) => {
      const q = query.toLowerCase();
      const matchQ = !q ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);
      const matchS = status === "Todos" ||
        (status === "Ativo" && c.status === "ativo") ||
        (status === "Inativo" && c.status === "inativo") ||
        (status === "VIP" && c.status === "vip");
      const matchO = owner === "Todos" || c.owner === owner;
      return matchQ && matchS && matchO;
    });
    if (sort === "Nome") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "Valor investido") list = [...list].sort((a, b) => b.monthly - a.monthly);
    return list;
  }, [query, status, owner, sort, clientes]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Clientes</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie todos os seus clientes em um só lugar
          </p>
        </div>
        <Button className="gap-2" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          Novo Cliente
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon={Users} iconBg="bg-primary/10" iconColor="text-primary"
          label="Total de Clientes" value="248" delta="+12 este mês" positive />
        <KpiCard icon={Star} iconBg="bg-amber-500/10" iconColor="text-amber-600"
          label="Clientes VIP" value="34" delta="+3 este mês" positive />
        <KpiCard icon={DollarSign} iconBg="bg-success/10" iconColor="text-success"
          label="Receita Recorrente" value="R$ 1.245.000" delta="+8,4%" positive />
        <KpiCard icon={AlertTriangle} iconBg="bg-destructive/10" iconColor="text-destructive"
          label="Em Risco" value="7" delta="Atenção" positive={false} />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome, empresa ou e-mail..."
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={status} onChange={setStatus} options={["Todos", "Ativo", "Inativo", "VIP"]} label="Status" />
            <Select value={owner} onChange={setOwner} options={["Todos", "Ana Silva", "João Pedro", "Marina Souza"]} label="Responsável" />
            <Select value={sort} onChange={setSort} options={["Mais recente", "Nome", "Valor investido"]} label="Ordenar" />
            <div className="ml-1 inline-flex rounded-lg border border-border p-1">
              <button
                onClick={() => setView("table")}
                className={cn("rounded-md p-1.5", view === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
                aria-label="Tabela"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView("cards")}
                className={cn("rounded-md p-1.5", view === "cards" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
                aria-label="Cards"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sempre cards; desktop respeita o toggle */}
      {view === "table" ? (
        <>
          {/* Tabela (apenas md+) */}
          <div className="hidden overflow-hidden rounded-xl border border-border bg-card shadow-card md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="whitespace-nowrap px-5 py-3">Cliente</th>
                    <th className="whitespace-nowrap px-5 py-3">Empresa</th>
                    <th className="whitespace-nowrap px-5 py-3">Plano</th>
                    <th className="whitespace-nowrap px-5 py-3">Valor Mensal</th>
                    <th className="whitespace-nowrap px-5 py-3">Responsável</th>
                    <th className="whitespace-nowrap px-5 py-3">Status</th>
                    <th className="whitespace-nowrap px-5 py-3">Último Contato</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => openDetails(c)}
                      className="group cursor-pointer transition-colors hover:bg-muted/40"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={c.name} />
                          <div className="min-w-0">
                            <div className="whitespace-nowrap font-medium text-foreground">{c.name}</div>
                            <div className="truncate text-xs text-muted-foreground">{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-foreground">{c.company}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-foreground">{c.plan}</td>
                      <td className="whitespace-nowrap px-5 py-3 font-medium text-foreground">{fmtBRL(c.monthly)}</td>
                      <td className="whitespace-nowrap px-5 py-3 text-foreground">{c.owner}</td>
                      <td className="whitespace-nowrap px-5 py-3"><StatusPill status={c.status} /></td>
                      <td className="whitespace-nowrap px-5 py-3 text-muted-foreground">{c.lastContact}</td>
                      <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              className="rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100 data-[state=open]:opacity-100"
                              aria-label="Abrir menu"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onSelect={() => openDetails(c)}>
                              <Eye className="mr-2 h-4 w-4" /> Ver detalhes
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => navigate({ to: "/clientes/$id", params: { id: c.id } })}
                            >
                              Abrir perfil completo
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Cards no mobile (substitui a tabela) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filtered.map((c) => (
              <ClienteCard key={c.id} c={c} onOpen={openDetails} />
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => (
            <ClienteCard key={c.id} c={c} onOpen={openDetails} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
        <div className="text-sm text-muted-foreground">
          Mostrando <span className="font-medium text-foreground">1-{filtered.length}</span> de{" "}
          <span className="font-medium text-foreground">248</span> clientes
        </div>
        <div className="inline-flex items-center gap-1">
          <PageBtn><ChevronLeft className="h-4 w-4" /></PageBtn>
          <PageBtn active>1</PageBtn>
          <PageBtn>2</PageBtn>
          <PageBtn>3</PageBtn>
          <span className="px-2 text-muted-foreground">…</span>
          <PageBtn>25</PageBtn>
          <PageBtn><ChevronRight className="h-4 w-4" /></PageBtn>
        </div>
      </div>

      <NewClienteDrawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={(c) => setExtras((prev) => [c, ...prev])}
      />
      <ClienteDetailsDrawer
        cliente={details}
        open={details !== null}
        onClose={() => setDetails(null)}
      />
    </div>
  );
}

function Select({
  value, onChange, options, label,
}: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <label className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-sm">
      <span className="text-xs font-medium text-muted-foreground">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer bg-transparent pr-1 text-sm font-medium text-foreground focus:outline-none"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const dim = size === "lg" ? "h-11 w-11 text-sm" : "h-9 w-9 text-xs";
  return (
    <div className={cn(
      "flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
      "bg-gradient-to-br from-primary to-purple-600",
      dim,
    )}>
      {initials(name)}
    </div>
  );
}

function StatusPill({ status }: { status: ClienteStatus }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
      statusClasses[status],
    )}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel[status]}
    </span>
  );
}

function PageBtn({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <button className={cn(
      "inline-flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-sm font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-foreground hover:bg-muted",
    )}>
      {children}
    </button>
  );
}

function ClienteCard({ c, onOpen }: { c: Cliente; onOpen: (c: Cliente) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(c)}
      className="rounded-xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <Avatar name={c.name} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate font-semibold text-foreground">{c.name}</div>
            <StatusPill status={c.status} />
          </div>
          <div className="truncate text-sm text-muted-foreground">{c.company}</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">Plano</div>
          <div className="truncate font-medium text-foreground">{c.plan}</div>
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">Valor</div>
          <div className="truncate font-medium text-foreground">{fmtBRL(c.monthly)}</div>
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">Responsável</div>
          <div className="truncate font-medium text-foreground">{c.owner}</div>
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">Último contato</div>
          <div className="truncate font-medium text-foreground">{c.lastContact}</div>
        </div>
      </div>
    </button>
  );
}
