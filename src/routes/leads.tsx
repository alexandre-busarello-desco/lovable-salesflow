import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { Search, Plus, ArrowRight, Check, User, Building2, BarChart3, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KanbanColumn } from "@/components/leads/KanbanColumn";
import { LeadCard } from "@/components/leads/LeadCard";
import { LeadDrawer } from "@/components/leads/LeadDrawer";
import {
  durationLabel,
  initialLeads,
  owners,
  origens,
  stages,
  type Lead,
  type StageId,
} from "@/components/leads/data";
import { toast } from "sonner";

export const Route = createFileRoute("/leads")({
  head: () => ({
    meta: [
      { title: "Leads — SalesFlow" },
      { name: "description", content: "Pipeline de vendas em formato Kanban — arraste e solte os leads entre etapas." },
    ],
  }),
  ssr: false,
  component: LeadsPage,
});

const STORAGE_KEY = "salesflow:leads:v1";

function loadLeads(): Lead[] {
  if (typeof window === "undefined") return initialLeads;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialLeads;
    return JSON.parse(raw) as Lead[];
  } catch {
    return initialLeads;
  }
}

function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("Todos");
  const [origemFilter, setOrigemFilter] = useState("Todas");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  // Hydrate from localStorage
  useEffect(() => {
    setLeads(loadLeads());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    }
  }, [leads, hydrated]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return leads.filter((l) => {
      const matchQ = !q ||
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q);
      const matchO = ownerFilter === "Todos" || l.owner === ownerFilter;
      const matchOrigem = origemFilter === "Todas" || l.origem === origemFilter;
      return matchQ && matchO && matchOrigem;
    });
  }, [leads, query, ownerFilter, origemFilter]);

  const byStage = useMemo(() => {
    const map: Record<StageId, Lead[]> = {
      novos: [], avaliacao: [], proposta: [], negociacao: [], fechado: [],
    };
    for (const l of filtered) map[l.stage].push(l);
    return map;
  }, [filtered]);

  const activeLead = activeId ? leads.find((l) => l.id === activeId) ?? null : null;

  const handleDragStart = (e: DragStartEvent) => {
    setActiveId(String(e.active.id));
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = e;
    if (!over) return;

    const leadId = String(active.id);
    const newStage = String(over.id) as StageId;
    const lead = leads.find((l) => l.id === leadId);
    if (!lead || lead.stage === newStage) return;

    const fromStage = lead.stage;
    const fromTitle = stages.find((s) => s.id === fromStage)?.title ?? "";
    const toTitle = stages.find((s) => s.id === newStage)?.title ?? "";
    const newStatus = stages.find((s) => s.id === newStage)?.defaultStatus ?? lead.status;
    const stayed = Date.now() - lead.enteredAt;
    const previousEnteredAt = lead.enteredAt;
    const previousStatus = lead.status;

    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? { ...l, stage: newStage, status: newStatus, enteredAt: Date.now() }
          : l,
      ),
    );

    const undo = () => {
      setLeads((prev) =>
        prev.map((l) =>
          l.id === leadId
            ? { ...l, stage: fromStage, status: previousStatus, enteredAt: previousEnteredAt }
            : l,
        ),
      );
      toast.success("Movimentação desfeita", {
        description: `${lead.name} voltou para ${fromTitle}.`,
      });
    };

    toast.custom(
      (id) => (
        <div className="w-[360px] rounded-xl border border-border bg-card p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10">
              <Check className="h-4 w-4 text-success" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-foreground">Lead movido com sucesso</div>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 border-t border-border pt-3 text-xs text-foreground">
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-semibold">{lead.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{lead.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">{fromTitle}</span>
              <ArrowRight className="h-3 w-3 text-muted-foreground" />
              <span className="font-semibold text-primary">{toTitle}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Ficou {durationLabel(stayed)} em {fromTitle}</span>
            </div>
          </div>
          <div className="mt-3 flex justify-end border-t border-border pt-2">
            <button
              onClick={() => { undo(); toast.dismiss(id); }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Desfazer
            </button>
          </div>
        </div>
      ),
      { duration: 4000 },
    );
  };

  const openCreate = () => {
    setEditingLead(null);
    setDrawerOpen(true);
  };

  const openEdit = (lead: Lead) => {
    setEditingLead(lead);
    setDrawerOpen(true);
  };

  const handleSave = (lead: Lead) => {
    setLeads((prev) => {
      const exists = prev.some((l) => l.id === lead.id);
      if (exists) return prev.map((l) => (l.id === lead.id ? lead : l));
      return [{ ...lead, stage: "novos", status: "Novo", enteredAt: Date.now() }, ...prev];
    });
    setEditingLead(lead);
  };

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Leads</h1>
          <p className="text-sm text-muted-foreground">Arraste os cards para mover entre etapas</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar lead..."
              className="w-56 pl-9"
            />
          </div>
          <Select value={ownerFilter} onValueChange={setOwnerFilter}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Responsável" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Todos">Todos os responsáveis</SelectItem>
              {owners.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={origemFilter} onValueChange={setOrigemFilter}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Origem" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Todas">Todas as origens</SelectItem>
              {origens.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button className="gap-2" onClick={openCreate}>
            <Plus className="h-4 w-4" /> Novo Lead
          </Button>
        </div>
      </div>

      {/* Kanban */}
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              leads={byStage[stage.id]}
              onCardClick={openEdit}
            />
          ))}
        </div>
        <DragOverlay dropAnimation={null}>
          {activeLead ? (
            <div className="rotate-2 opacity-95 shadow-2xl">
              <LeadCard lead={activeLead} onClick={() => {}} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <LeadDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={editingLead}
        onSave={handleSave}
      />
    </div>
  );
}
