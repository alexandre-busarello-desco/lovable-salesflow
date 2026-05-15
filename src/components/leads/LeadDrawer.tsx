import { useEffect, useState } from "react";
import { X, Save, Plus, Phone, Mail, Calendar, FileText, StickyNote, Building2, Check } from "lucide-react";
import { Sheet, SheetContent, SheetOverlay, SheetPortal } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  fmtBRL,
  origens,
  owners,
  stages,
  type Activity,
  type Lead,
  type LeadStatus,
  type Owner,
  type Origem,
  type Temperature,
} from "./data";
import { toast } from "sonner";

const statusOptions: LeadStatus[] = [
  "Novo",
  "Em avaliação",
  "Em proposta",
  "Em negociação",
  "Ganho",
  "Perdido",
];

const activityIcon = {
  "Ligação": Phone,
  "E-mail": Mail,
  "Reunião": Calendar,
  "Proposta": FileText,
  "Nota": StickyNote,
};

interface Props {
  open: boolean;
  onClose: () => void;
  lead: Lead | null; // null = new lead
  onSave: (lead: Lead) => void;
}

const emptyLead = (): Lead => ({
  id: `l${Date.now()}`,
  name: "",
  company: "",
  value: 0,
  owner: "Ana Costa",
  origem: "Site",
  status: "Novo",
  stage: "novos",
  temperature: "frio",
  enteredAt: Date.now(),
  activities: [],
});

export function LeadDrawer({ open, onClose, lead, onSave }: Props) {
  const isNew = !lead;
  const [draft, setDraft] = useState<Lead>(lead ?? emptyLead());
  const [obsSaved, setObsSaved] = useState(false);
  const [actType, setActType] = useState<Activity["type"]>("Ligação");
  const [actDesc, setActDesc] = useState("");

  useEffect(() => {
    if (open) {
      setDraft(lead ?? emptyLead());
      setObsSaved(false);
      setActDesc("");
    }
  }, [open, lead]);

  const update = <K extends keyof Lead>(key: K, value: Lead[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const handleSave = () => {
    if (!draft.name.trim()) {
      toast.error("Informe o nome do lead");
      return;
    }
    onSave(draft);
    toast.success("Lead atualizado com sucesso");
    onClose();
  };

  const handleSaveObs = () => {
    onSave(draft);
    setObsSaved(true);
    setTimeout(() => setObsSaved(false), 2000);
  };

  const handleAddActivity = () => {
    if (!actDesc.trim()) return;
    const newAct: Activity = {
      id: `a${Date.now()}`,
      type: actType,
      description: actDesc.trim(),
      author: draft.owner,
      time: "agora",
    };
    const updated = { ...draft, activities: [newAct, ...draft.activities] };
    setDraft(updated);
    onSave(updated);
    setActDesc("");
  };

  const stageTitle = stages.find((s) => s.id === draft.stage)?.title ?? "Novos Contatos";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetPortal>
        <SheetOverlay />
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 p-0 sm:max-w-[520px]"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-border px-6 py-5">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {isNew ? "Novo lead" : "Detalhe do lead"}
              </div>
              <h2 className="mt-1 truncate text-2xl font-bold text-foreground">
                {draft.name || "Sem nome"}
              </h2>
              {!isNew && (
                <span className="mt-2 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  {stageTitle}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>Cancelar</Button>
              <Button size="sm" className="gap-1.5" onClick={handleSave}>
                <Save className="h-3.5 w-3.5" /> Salvar
              </Button>
              <button
                onClick={onClose}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {/* Form */}
            <div className="space-y-4">
              <Field label="Nome completo">
                <Input value={draft.name} onChange={(e) => update("name", e.target.value)} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Empresa">
                  <Input value={draft.company} onChange={(e) => update("company", e.target.value)} />
                </Field>
                <Field label="Cargo">
                  <Input value={draft.cargo ?? ""} onChange={(e) => update("cargo", e.target.value)} />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="E-mail">
                  <Input type="email" value={draft.email ?? ""} onChange={(e) => update("email", e.target.value)} />
                </Field>
                <Field label="Telefone">
                  <Input value={draft.phone ?? ""} onChange={(e) => update("phone", e.target.value)} />
                </Field>
              </div>

              <Field label="LinkedIn">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">in/</span>
                  <Input
                    value={draft.linkedin ?? ""}
                    onChange={(e) => update("linkedin", e.target.value)}
                    className="pl-9"
                  />
                </div>
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Origem">
                  <Select value={draft.origem} onValueChange={(v) => update("origem", v as Origem)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {origens.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Vendedor responsável">
                  <Select value={draft.owner} onValueChange={(v) => update("owner", v as Owner)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {owners.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Valor estimado (R$)">
                  <Input
                    type="number"
                    value={draft.value}
                    onChange={(e) => update("value", Number(e.target.value))}
                  />
                </Field>
                <Field label="Status">
                  <Select value={draft.status} onValueChange={(v) => update("status", v as LeadStatus)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field label="Temperatura">
                <div className="grid grid-cols-3 gap-2">
                  <TempBtn t="quente" current={draft.temperature} onClick={() => update("temperature", "quente")} />
                  <TempBtn t="morno" current={draft.temperature} onClick={() => update("temperature", "morno")} />
                  <TempBtn t="frio" current={draft.temperature} onClick={() => update("temperature", "frio")} />
                </div>
              </Field>

              <Field label="Observações">
                <Textarea
                  rows={4}
                  value={draft.notes ?? ""}
                  onChange={(e) => update("notes", e.target.value)}
                />
                <div className="mt-2 flex items-center justify-end gap-2">
                  {obsSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                      <Check className="h-3 w-3" /> Observação salva
                    </span>
                  )}
                  <Button size="sm" className="gap-1.5" onClick={handleSaveObs}>
                    <Save className="h-3.5 w-3.5" /> Salvar Observação
                  </Button>
                </div>
              </Field>
            </div>

            {/* Histórico */}
            {!isNew && (
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-between border-t border-border pt-6">
                  <h3 className="text-lg font-bold text-foreground">Histórico</h3>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {draft.status}
                  </span>
                </div>

                {/* Add activity */}
                <div className="rounded-xl bg-muted/60 p-4">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Adicionar atividade
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={actType} onValueChange={(v) => setActType(v as Activity["type"])}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(["Ligação", "E-mail", "Reunião", "Proposta", "Nota"] as const).map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Descrição"
                      value={actDesc}
                      onChange={(e) => setActDesc(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddActivity()}
                      className="flex-1"
                    />
                    <Button size="icon" onClick={handleAddActivity} aria-label="Adicionar">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Timeline */}
                <ul className="relative mt-5 space-y-4">
                  <span className="absolute left-4 top-2 bottom-2 w-px bg-border" aria-hidden />
                  {draft.activities.map((a) => {
                    const Icon = activityIcon[a.type];
                    const isNote = a.type === "Nota";
                    return (
                      <li key={a.id} className="relative flex items-start gap-3">
                        <div className={cn(
                          "z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                          isNote ? "bg-muted" : "bg-primary/10",
                        )}>
                          <Icon className={cn("h-4 w-4", isNote ? "text-muted-foreground" : "text-primary")} />
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-foreground">{a.description}</div>
                              <div className="text-xs text-muted-foreground">{a.author}</div>
                            </div>
                            <span className="shrink-0 text-xs text-muted-foreground">{a.time}</span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                  {draft.activities.length === 0 && (
                    <li className="text-sm text-muted-foreground">Nenhuma atividade registrada.</li>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Footer info row */}
          {!isNew && (
            <div className="flex items-center gap-3 border-t border-border px-6 py-2.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> {draft.company}
              </span>
              <span>·</span>
              <span className="font-semibold text-success">{fmtBRL(draft.value)}</span>
            </div>
          )}

          {/* Sticky save bar */}
          <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-6 py-3">
            <Button variant="outline" onClick={onClose}>Cancelar</Button>
            <Button className="gap-1.5" onClick={handleSave}>
              <Save className="h-4 w-4" /> Salvar
            </Button>
          </div>
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}

const tempStyles: Record<Temperature, { label: string; dot: string; selected: string }> = {
  quente: { label: "Quente", dot: "bg-[#EF4444]", selected: "bg-[#EF4444]/10 border-[#EF4444] text-[#EF4444]" },
  morno: { label: "Morno", dot: "bg-[#F59E0B]", selected: "bg-[#F59E0B]/10 border-[#F59E0B] text-[#F59E0B]" },
  frio: { label: "Frio", dot: "bg-[#3B82F6]", selected: "bg-[#3B82F6]/10 border-[#3B82F6] text-[#3B82F6]" },
};

function TempBtn({ t, current, onClick }: { t: Temperature; current: Temperature; onClick: () => void }) {
  const s = tempStyles[t];
  const active = current === t;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
        active ? s.selected : "border-border bg-background text-muted-foreground hover:bg-muted",
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", s.dot)} />
      {s.label}
    </button>
  );
}
