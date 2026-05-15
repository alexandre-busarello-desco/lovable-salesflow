import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Plus,
  Mail,
  Bot,
  Activity,
  AlertTriangle,
  TrendingUp,
  ClipboardList,
  Clock,
  Settings as SettingsIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { BrowserTabs, type BrowserTab } from "@/components/oportunidades/BrowserTabs";
import { TemplatesTab } from "@/components/oportunidades/TemplatesTab";
import { TemplateEditorModal } from "@/components/oportunidades/TemplateEditorModal";
import { AgendamentosTab } from "@/components/oportunidades/AgendamentosTab";
import { NovoAgendamentoModal } from "@/components/oportunidades/NovoAgendamentoModal";
import { AutomacoesTab } from "@/components/oportunidades/AutomacoesTab";
import { NovaAutomacaoModal } from "@/components/oportunidades/NovaAutomacaoModal";
import { IAAssistantTab } from "@/components/oportunidades/IAAssistantTab";
import type { Template } from "@/components/oportunidades/data";

export const Route = createFileRoute("/oportunidades")({
  head: () => ({
    meta: [
      { title: "Oportunidades — SalesFlow" },
      {
        name: "description",
        content: "Engaje seus leads com mensagens automáticas e sugestões de IA.",
      },
    ],
  }),
  component: OportunidadesPage,
});

const defaultTabs: BrowserTab[] = [
  { id: "templates", label: "Templates", icon: ClipboardList },
  { id: "agendamentos", label: "Agendamentos", icon: Clock },
  { id: "automacoes", label: "Automações", icon: SettingsIcon },
  { id: "ia", label: "IA Assistant", icon: Bot },
];

function OportunidadesPage() {
  const [tabs, setTabs] = useState<BrowserTab[]>(defaultTabs);
  const [active, setActive] = useState("templates");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Template | undefined>();
  const [agOpen, setAgOpen] = useState(false);
  const [autoOpen, setAutoOpen] = useState(false);

  const openEditor = (t?: Template) => {
    setEditing(t);
    setEditorOpen(true);
  };

  const closeTab = (id: string) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (active === id && next.length) setActive(next[0].id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Oportunidades</h1>
          <p className="text-sm text-muted-foreground">
            Engaje seus leads com mensagens automáticas e sugestões de IA
          </p>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nova Ação
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56 p-1">
            <button
              onClick={() => {
                setActive("templates");
                openEditor();
              }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted"
            >
              <ClipboardList className="h-4 w-4 text-primary" />
              Novo Template
            </button>
            <button
              onClick={() => {
                setActive("agendamentos");
                setAgOpen(true);
              }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted"
            >
              <Clock className="h-4 w-4 text-primary" />
              Novo Agendamento
            </button>
            <button
              onClick={() => {
                setActive("automacoes");
                setAutoOpen(true);
              }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted"
            >
              <SettingsIcon className="h-4 w-4 text-primary" />
              Nova Automação
            </button>
            <button
              onClick={() => setActive("ia")}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted"
            >
              <Bot className="h-4 w-4 text-primary" />
              Novo Fluxo de IA
            </button>
          </PopoverContent>
        </Popover>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={Mail}
          iconBg="bg-primary/10"
          iconColor="text-primary"
          label="Mensagens Agendadas"
          value="24"
          delta="+6 esta semana"
          positive
        />
        <KpiCard
          icon={Activity}
          iconBg="bg-blue-500/10"
          iconColor="text-blue-600"
          label="Automações Ativas"
          value="5"
          delta="3 disparadas hoje"
          positive
        />
        <KpiCard
          icon={TrendingUp}
          iconBg="bg-success/10"
          iconColor="text-success"
          label="Taxa de Resposta"
          value="38,4%"
          delta="+4,2% vs mês anterior"
          positive
        />
        <KpiCard
          icon={AlertTriangle}
          iconBg="bg-destructive/10"
          iconColor="text-destructive"
          label="Leads Parados"
          value="17"
          delta="Aguardando ação"
          positive={false}
        />
      </div>

      <div>
        <BrowserTabs
          tabs={tabs.map((t, i) => ({ ...t, closable: i > 0 }))}
          active={active}
          onSelect={setActive}
          onClose={closeTab}
          onAdd={() => toast("Adicionar visualização personalizada (em breve)")}
        />

        <div className="rounded-b-xl rounded-tr-xl border border-t-0 border-border bg-background p-5">
          {active === "templates" && <TemplatesTab onOpen={openEditor} />}
          {active === "agendamentos" && <AgendamentosTab onNew={() => setAgOpen(true)} />}
          {active === "automacoes" && <AutomacoesTab onNew={() => setAutoOpen(true)} />}
          {active === "ia" && <IAAssistantTab />}
        </div>
      </div>

      <TemplateEditorModal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        template={editing}
      />
      <NovoAgendamentoModal open={agOpen} onClose={() => setAgOpen(false)} />
      <NovaAutomacaoModal open={autoOpen} onClose={() => setAutoOpen(false)} />
    </div>
  );
}
