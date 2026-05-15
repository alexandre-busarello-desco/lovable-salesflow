import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, Mail, Phone, Calendar, Pencil, DollarSign, Package, Clock, Star,
  Linkedin, Globe, MapPin, Building2, CheckCircle2, FileText, Plus,
  UserPlus, Download,
} from "lucide-react";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { getCliente, initials, statusLabel, statusClasses, fmtBRL } from "@/components/clientes/data";

export const Route = createFileRoute("/clientes/$id")({
  head: () => ({
    meta: [
      { title: "Perfil do Cliente — SalesFlow" },
      { name: "description", content: "Visualize informações detalhadas do cliente." },
    ],
  }),
  loader: ({ params }) => {
    const c = getCliente(params.id);
    if (!c) throw notFound();
    return { cliente: c };
  },
  errorComponent: ({ error }) => (
    <div className="rounded-xl border border-border bg-card p-8 text-center">
      <h2 className="text-lg font-semibold">Erro ao carregar cliente</h2>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      <Link to="/clientes" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
        Voltar para clientes
      </Link>
    </div>
  ),
  notFoundComponent: () => (
    <div className="rounded-xl border border-border bg-card p-8 text-center">
      <h2 className="text-lg font-semibold">Cliente não encontrado</h2>
      <Link to="/clientes" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
        Voltar para clientes
      </Link>
    </div>
  ),
  component: ClienteProfile,
});

type Tab = "visao" | "atividades" | "negocios" | "documentos" | "notas";

function ClienteProfile() {
  const { cliente: c } = Route.useLoaderData();
  const [tab, setTab] = useState<Tab>("visao");

  // Defaults for non-rich clients
  const totalInvested = c.totalInvested ?? fmtBRL(c.monthly * 12);
  const totalDelta = c.totalDelta ?? `+${fmtBRL(c.monthly)} este mês`;
  const contracts = c.contracts ?? 1;
  const nextRenewal = c.nextRenewal ?? "60 dias";
  const healthScore = c.healthScore ?? 78;
  const since = c.since ?? "01/01/2024";

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/clientes"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <nav className="text-sm text-muted-foreground">
            <Link to="/clientes" className="hover:text-foreground">Clientes</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-foreground">{c.name}</span>
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2"><Pencil className="h-4 w-4" />Editar</Button>
          <Button variant="outline" size="sm" className="gap-2"><Mail className="h-4 w-4" />Enviar e-mail</Button>
          <Button variant="outline" size="sm" className="gap-2"><Phone className="h-4 w-4" />Ligar</Button>
          <Button size="sm" className="gap-2"><Calendar className="h-4 w-4" />Agendar Reunião</Button>
        </div>
      </div>

      {/* Header card */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-2xl font-bold text-white">
              {initials(c.name)}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{c.name}</h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {c.role ?? "Diretor"} • {c.company}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Cliente Ativo
                </span>
                {c.status === "vip" && (
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", statusClasses.vip)}>
                    <Star className="h-3 w-3" /> VIP
                  </span>
                )}
                {c.status === "risco" && (
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", statusClasses.risco)}>
                    {statusLabel.risco}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="space-y-1 text-sm md:text-right">
            <div className="text-muted-foreground">Cliente desde <span className="font-medium text-foreground">Mar/2023</span></div>
            <div className="text-muted-foreground">Último contato <span className="font-medium text-foreground">{c.lastContact}</span></div>
            <div className="text-muted-foreground">Responsável: <span className="font-medium text-foreground">{c.owner}</span></div>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon={DollarSign} iconBg="bg-primary/10" iconColor="text-primary"
          label="Valor Total Investido" value={totalInvested} delta={totalDelta} positive />
        <KpiCard icon={Package} iconBg="bg-blue-500/10" iconColor="text-blue-600"
          label="Contratos Ativos" value={String(contracts)} delta={`Plano ${c.plan}`} positive />
        <KpiCard icon={Clock} iconBg="bg-amber-500/10" iconColor="text-amber-600"
          label="Próximo Vencimento" value={nextRenewal} delta="Renovação anual" positive />
        <KpiCard icon={Star} iconBg="bg-success/10" iconColor="text-success"
          label="Health Score" value={`${healthScore}/100`} delta={healthScore >= 80 ? "Excelente" : "Atenção"} positive={healthScore >= 80} />
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex gap-6">
          {([
            ["visao", "Visão Geral"],
            ["atividades", "Atividades"],
            ["negocios", "Negócios"],
            ["documentos", "Documentos"],
            ["notas", "Notas"],
          ] as [Tab, string][]).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={cn(
                "relative -mb-px border-b-2 px-1 py-3 text-sm font-medium transition-colors",
                tab === k
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {tab === "visao" && <VisaoGeral c={c} since={since} />}
      {tab === "atividades" && <AtividadesTab />}
      {tab === "negocios" && <NegociosTab />}
      {tab === "documentos" && <DocumentosTab />}
      {tab === "notas" && <NotasTab />}
    </div>
  );
}

function Card({ title, action, children, className }: {
  title: string; action?: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-card", className)}>
      <div className="flex items-center justify-between px-5 py-4">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {action}
      </div>
      <div className="px-5 pb-5">{children}</div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}

function VisaoGeral({ c, since }: { c: ReturnType<typeof getCliente> & {}; since: string }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <Card title="Informações de Contato">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InfoRow icon={Mail} label="E-mail" value={c.email} />
            <InfoRow icon={Phone} label="Telefone" value={c.phone ?? "(11) 90000-0000"} />
            <InfoRow icon={Linkedin} label="LinkedIn" value={c.linkedin ?? "—"} />
            <InfoRow icon={Globe} label="Website" value={c.website ?? "—"} />
            <InfoRow icon={MapPin} label="Endereço" value={c.address ?? "—"} />
            <InfoRow icon={Building2} label="CNPJ" value={c.cnpj ?? "—"} />
          </div>
        </Card>

        <Card title="Sobre a Empresa">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Setor" value={c.sector ?? "Tecnologia"} />
            <Field label="Tamanho" value={c.size ?? "50-150 funcionários"} />
            <Field label="Faturamento Anual" value={c.revenue ?? "R$ 10M - R$ 50M"} />
            <Field label="Fundada em" value={c.founded ?? "2018"} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {c.description ?? "Empresa em crescimento, atuando no segmento com foco em qualidade e inovação. Parceira estratégica há mais de um ano."}
          </p>
        </Card>

        <Card title="Atividades Recentes" action={<button className="text-sm font-medium text-primary hover:underline">Ver todas</button>}>
          <ul className="-mx-1 divide-y divide-border">
            {[
              { icon: CheckCircle2, bg: "bg-success/10", color: "text-success", title: "Negócio fechado", desc: `Plano ${c.plan} ${fmtBRL(c.monthly)}/mês`, time: "há 20 min" },
              { icon: Phone, bg: "bg-primary/10", color: "text-primary", title: "Ligação realizada", desc: "Demonstração agendada", time: "há 3 dias" },
              { icon: Mail, bg: "bg-blue-500/10", color: "text-blue-600", title: "Proposta enviada", desc: "Enviada por e-mail", time: "há 1 semana" },
              { icon: Calendar, bg: "bg-amber-500/10", color: "text-amber-600", title: "Reunião concluída", desc: "Reunião de descoberta", time: "há 2 semanas" },
            ].map((a, i) => (
              <li key={i} className="flex items-center gap-3 px-1 py-3">
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", a.bg)}>
                  <a.icon className={cn("h-4 w-4", a.color)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <span className="font-semibold text-foreground">{a.title}</span>
                    <span className="text-muted-foreground"> — {a.desc}</span>
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="space-y-4">
        <Card title="Responsável pela Conta">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-sm font-semibold text-white">
              {initials(c.owner)}
            </div>
            <div>
              <div className="font-medium text-foreground">{c.owner}</div>
              <div className="text-xs text-muted-foreground">Sales Manager</div>
            </div>
          </div>
          <button className="mt-4 text-sm font-medium text-primary hover:underline">Transferir conta</button>
        </Card>

        <Card title="Contatos Adicionais" action={<button className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"><Plus className="h-3.5 w-3.5" />Adicionar</button>}>
          <ul className="space-y-3">
            {[
              { name: "Mariana Santos", role: "CFO" },
              { name: "Pedro Costa", role: "CTO" },
              { name: "Juliana Reis", role: "Procurement Manager" },
            ].map((p) => (
              <li key={p.name} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-purple-500 text-xs font-semibold text-white">
                  {initials(p.name)}
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.role}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Tags">
          <div className="flex flex-wrap gap-2">
            <Pill className="bg-primary/10 text-primary">Enterprise</Pill>
            <Pill className="bg-amber-500/10 text-amber-600">Renovação Q1</Pill>
            <Pill className="bg-success/10 text-success">Upsell</Pill>
            <Pill className="bg-blue-500/10 text-blue-600">Decisor</Pill>
            <button className="inline-flex items-center gap-1 rounded-full border border-dashed border-border px-2.5 py-0.5 text-xs font-medium text-muted-foreground hover:bg-muted">
              <Plus className="h-3 w-3" /> Adicionar tag
            </button>
          </div>
        </Card>

        <Card title="Datas Importantes">
          <ul className="space-y-2.5 text-sm">
            <DateRow label="Cliente desde" value={since} />
            <DateRow label="Último contato" value="hoje" />
            <DateRow label="Próximo follow-up" value={c.nextFollowup ?? "22/05/2026"} />
            <DateRow label="Renovação contrato" value={c.renewalDate ?? "30/05/2026"} />
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-medium text-foreground">{value}</div>
    </div>
  );
}

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", className)}>{children}</span>;
}

function DateRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </li>
  );
}

function AtividadesTab() {
  const items = [
    { icon: CheckCircle2, bg: "bg-success/10", color: "text-success", title: "Negócio fechado: Plano Enterprise R$ 12.000/mês", time: "há 20 min" },
    { icon: Phone, bg: "bg-primary/10", color: "text-primary", title: "Ligação realizada — Demonstração agendada", time: "há 3 dias" },
    { icon: Mail, bg: "bg-blue-500/10", color: "text-blue-600", title: "Proposta enviada por e-mail", time: "há 1 semana" },
    { icon: Calendar, bg: "bg-amber-500/10", color: "text-amber-600", title: "Reunião de descoberta concluída", time: "há 2 semanas" },
    { icon: UserPlus, bg: "bg-purple-500/10", color: "text-purple-600", title: "Lead qualificado e convertido em cliente", time: "há 1 mês" },
  ];
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <ul className="divide-y divide-border">
        {items.map((a, i) => (
          <li key={i} className="flex items-center gap-4 px-5 py-4">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", a.bg)}>
              <a.icon className={cn("h-5 w-5", a.color)} />
            </div>
            <div className="flex-1 text-sm font-medium text-foreground">{a.title}</div>
            <span className="text-xs text-muted-foreground">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NegociosTab() {
  const rows = [
    { name: "Renovação Plano Enterprise 2026", value: "R$ 144.000", stage: "Negociação", prob: "85%", date: "30/05/2026", status: "andamento" },
    { name: "Upsell Módulo Analytics", value: "R$ 36.000", stage: "Proposta", prob: "60%", date: "15/06/2026", status: "andamento" },
    { name: "Plano Enterprise 2024", value: "R$ 120.000", stage: "Fechado", prob: "100%", date: "20/03/2024", status: "ganho" },
    { name: "Plano Pro inicial", value: "R$ 54.000", stage: "Fechado", prob: "100%", date: "15/03/2023", status: "ganho" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/40 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-5 py-3">Nome do Negócio</th>
            <th className="px-5 py-3">Valor</th>
            <th className="px-5 py-3">Estágio</th>
            <th className="px-5 py-3">Probabilidade</th>
            <th className="px-5 py-3">Previsão</th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.name} className="hover:bg-muted/40">
              <td className="px-5 py-3 font-medium text-foreground">{r.name}</td>
              <td className="px-5 py-3 text-foreground">{r.value}</td>
              <td className="px-5 py-3 text-foreground">{r.stage}</td>
              <td className="px-5 py-3 text-foreground">{r.prob}</td>
              <td className="px-5 py-3 text-muted-foreground">{r.date}</td>
              <td className="px-5 py-3">
                <span className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                  r.status === "ganho" ? "bg-success/10 text-success" : "bg-amber-500/10 text-amber-600",
                )}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {r.status === "ganho" ? "Ganho" : "Em andamento"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocumentosTab() {
  const docs = [
    { name: "Contrato_Enterprise_2025.pdf", type: "Contrato", size: "2.4 MB", date: "15/03/2025" },
    { name: "Proposta_Renovacao_2026.pdf", type: "Proposta", size: "1.8 MB", date: "há 1 semana" },
    { name: "NF_Marco_2026.pdf", type: "Nota Fiscal", size: "340 KB", date: "01/03/2026" },
    { name: "Apresentacao_Analytics.pdf", type: "Apresentação", size: "5.2 MB", date: "há 3 dias" },
  ];
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" className="gap-2"><Plus className="h-4 w-4" />Adicionar documento</Button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {docs.map((d) => (
          <div key={d.name} className="group rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:border-primary/40 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <button className="rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100">
                <Download className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 truncate text-sm font-semibold text-foreground" title={d.name}>{d.name}</div>
            <div className="mt-1 text-xs text-muted-foreground">{d.type} • {d.size}</div>
            <div className="mt-1 text-xs text-muted-foreground">{d.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotasTab() {
  const notes = [
    { author: "Ana Silva", time: "há 2 dias", text: "Cliente demonstrou interesse no módulo de Analytics. Marcar reunião com o CTO para apresentar a integração na próxima semana." },
    { author: "João Pedro", time: "há 1 semana", text: "Renovação do contrato Enterprise confirmada verbalmente. Aguardando aprovação formal do CFO até o final do mês." },
    { author: "Ana Silva", time: "há 3 semanas", text: "Excelente reunião de QBR. Cliente muito satisfeito com o ROI obtido. Possibilidade clara de upsell no próximo trimestre." },
  ];
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-4 shadow-card">
        <Textarea placeholder="Escreva uma nova nota interna..." className="min-h-[80px] resize-none border-none p-0 shadow-none focus-visible:ring-0" />
        <div className="mt-3 flex justify-end">
          <Button size="sm" className="gap-2"><Plus className="h-4 w-4" />Nova nota</Button>
        </div>
      </div>
      <div className="space-y-3">
        {notes.map((n, i) => (
          <div key={i} className="group rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-xs font-semibold text-white">
                {initials(n.author)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-semibold text-foreground">{n.author}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{n.time}</span>
                  </div>
                  <div className="opacity-0 transition-opacity group-hover:opacity-100">
                    <button className="text-xs font-medium text-muted-foreground hover:text-foreground">Editar</button>
                    <span className="mx-2 text-muted-foreground">·</span>
                    <button className="text-xs font-medium text-muted-foreground hover:text-destructive">Excluir</button>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{n.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
