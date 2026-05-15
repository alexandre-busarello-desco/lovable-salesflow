import { useState } from "react";
import {
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  RotateCw,
  Calendar,
  Send,
  Trash2,
  Bot,
  ChevronsUpDown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { suggestions, tempColors, history, type Suggestion } from "./data";

const objectives = [
  { v: "aquecer", label: "🔥 Aquecer lead frio" },
  { v: "reengajar", label: "💬 Reengajar lead parado" },
  { v: "fechar", label: "🎯 Negociar / Fechar" },
  { v: "objecao", label: "🪤 Quebrar objeção" },
  { v: "oferta", label: "🎁 Apresentar oferta especial" },
  { v: "agendar", label: "📞 Agendar reunião" },
  { v: "outro", label: "✏️ Outro" },
];
const tones = ["Formal", "Profissional", "Amigável", "Descontraído"];

const initials = (n: string) =>
  n.split(" ").slice(0, 2).map((s) => s[0]).join("").toUpperCase();

export function IAAssistantTab() {
  const [mode, setMode] = useState<"unico" | "grupo" | "todos">("todos");
  const [selectedClient, setSelectedClient] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("Stage: Avaliação");
  const [objective, setObjective] = useState("reengajar");
  const [tone, setTone] = useState("Amigável");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Suggestion[] | null>(null);
  const [webhook, setWebhook] = useState("");

  const generate = () => {
    setLoading(true);
    setResults(null);
    setTimeout(() => {
      setLoading(false);
      setResults(suggestions);
      toast.success("Sugestões geradas pela IA");
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <aside className="w-full shrink-0 rounded-xl border border-border bg-card p-5 shadow-card lg:w-[380px]">
        <h3 className="flex items-center gap-2 font-semibold">
          <Bot className="h-4 w-4 text-primary" />
          Gerar Sugestões com IA
        </h3>

        <div className="mt-5 space-y-5">
          <div>
            <Label className="text-xs uppercase tracking-wide">Para quem gerar?</Label>
            <div className="mt-1.5 inline-flex w-full rounded-lg border border-border p-0.5">
              {([
                ["unico", "Um cliente"],
                ["grupo", "Grupo"],
                ["todos", "Todos"],
              ] as const).map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setMode(v)}
                  className={cn(
                    "flex-1 rounded-md px-2 py-1.5 text-xs font-medium",
                    mode === v
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>

            {mode === "unico" && (
              <div className="mt-2 space-y-1.5">
                <Input
                  placeholder="Buscar cliente pelo nome..."
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                />
                <p className="text-[11px] text-muted-foreground">
                  A IA vai usar histórico de conversa, perfil e dados do CRM deste cliente.
                </p>
              </div>
            )}

            {mode === "grupo" && (
              <div className="mt-2 space-y-2">
                <Label className="text-[11px]">Categoria / Grupo</Label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Stage: Avaliação",
                    "Stage: Proposta",
                    "Stage: Negociação",
                    "Temperatura: Quente",
                    "Temperatura: Morno",
                    "Temperatura: Frio",
                    "Tag: SaaS",
                    "Tag: Enterprise",
                    "Sem resposta há 7+ dias",
                  ].map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedGroup(c)}
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px]",
                        selectedGroup === c
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent text-accent-foreground hover:bg-accent/70",
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="rounded-md bg-muted/50 p-2 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">23 leads</span> em{" "}
                  <span className="font-medium text-foreground">{selectedGroup}</span> ·{" "}
                  <button className="text-primary hover:underline">Ver lista</button>
                </div>
              </div>
            )}

            {mode === "todos" && (
              <div className="mt-2 rounded-md bg-muted/50 p-2 text-xs text-muted-foreground">
                A IA vai gerar sugestões para <span className="font-semibold text-foreground">todos os clientes ativos</span> (124 leads).
              </div>
            )}
          </div>

          <div>
            <Label className="text-xs uppercase tracking-wide">Objetivo da Mensagem</Label>
            <div className="mt-2 space-y-1">
              {objectives.map((o) => (
                <label
                  key={o.v}
                  className="flex cursor-pointer items-center gap-2 rounded-md p-1.5 text-sm hover:bg-muted/50"
                >
                  <input
                    type="radio"
                    name="obj"
                    checked={objective === o.v}
                    onChange={() => setObjective(o.v)}
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs uppercase tracking-wide">Tom da Mensagem</Label>
            <div className="mt-2 inline-flex w-full rounded-lg border border-border p-0.5">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={cn(
                    "flex-1 rounded-md px-1.5 py-1.5 text-[11px] font-medium",
                    tone === t ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs uppercase tracking-wide">Canal</Label>
            <div className="mt-2 flex gap-2">
              {["WhatsApp", "E-mail", "SMS"].map((c) => (
                <button
                  key={c}
                  onClick={() => setChannel(c)}
                  className={cn(
                    "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium",
                    channel === c
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs uppercase tracking-wide">Contexto Adicional</Label>
            <Textarea
              placeholder="Adicione informações específicas que a IA deve considerar..."
              rows={3}
              className="mt-2 text-sm"
            />
          </div>

          <div className="rounded-lg border border-border">
            <button
              onClick={() => setAdvancedOpen((o) => !o)}
              className="flex w-full items-center justify-between p-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <ChevronsUpDown className="h-3.5 w-3.5" />
                Configuração de IA
              </span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", advancedOpen && "rotate-180")} />
            </button>
            {advancedOpen && (
              <div className="space-y-3 border-t border-border p-3">
                <div>
                  <Label className="text-[11px]">Modelo</Label>
                  <select className="mt-1 w-full rounded-md border border-border bg-card p-1.5 text-xs">
                    <option>GPT-4</option>
                    <option>Claude</option>
                    <option>Llama</option>
                  </select>
                </div>
                <div>
                  <Label className="text-[11px]">Webhook n8n URL</Label>
                  <Input
                    value={webhook}
                    onChange={(e) => setWebhook(e.target.value)}
                    placeholder="https://n8n.suaempresa.com/webhook/..."
                    className="mt-1 text-xs"
                  />
                </div>
                {[
                  ["Incluir histórico de conversa?", true],
                  ["Incluir perfil do lead?", true],
                  ["Incluir dados do CRM?", true],
                ].map(([l, def]) => (
                  <div key={l as string} className="flex items-center justify-between text-xs">
                    <span>{l as string}</span>
                    <Switch defaultChecked={def as boolean} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button onClick={generate} disabled={loading} className="w-full gap-2">
            <Sparkles className="h-4 w-4" />
            {loading ? "Consultando IA..." : "Gerar Sugestões com IA"}
          </Button>
        </div>
      </aside>

      <div className="flex-1 space-y-4">
        {!results && !loading && (
          <div className="flex h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">
              Selecione leads e gere sugestões personalizadas com IA
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              💡 A IA analisa o histórico de conversa, perfil e dados do CRM para sugerir as melhores mensagens.
            </p>
          </div>
        )}

        {loading && (
          <div className="flex h-[400px] flex-col items-center justify-center rounded-xl border border-border bg-card p-8">
            <div className="flex items-center gap-2 text-primary">
              <Bot className="h-6 w-6 animate-pulse" />
              <span className="text-lg font-semibold">Consultando IA</span>
              <span className="flex gap-0.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        )}

        {results &&
          results.map((s) => <SuggestionCard key={s.id} suggestion={s} />)}

        {results && (
          <div className="rounded-xl border border-border bg-card shadow-card">
            <button
              onClick={() => setHistoryOpen((o) => !o)}
              className="flex w-full items-center justify-between p-4 text-sm font-semibold"
            >
              <span>Histórico de Sugestões · {history.length}</span>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", historyOpen && "rotate-180")}
              />
            </button>
            {historyOpen && (
              <div className="divide-y divide-border border-t border-border text-sm">
                {history.map((h) => (
                  <div key={h.id} className="flex items-center justify-between p-3">
                    <div>
                      <div className="font-medium">{h.recipient}</div>
                      <div className="text-xs text-muted-foreground">{h.date}</div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        h.outcome === "Enviada"
                          ? "bg-emerald-100 text-emerald-700"
                          : h.outcome === "Agendada"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-100 text-gray-600",
                      )}
                    >
                      {h.outcome}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SuggestionCard({ suggestion: s }: { suggestion: Suggestion }) {
  const [variant, setVariant] = useState(0);
  const [reasoningOpen, setReasoningOpen] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
          {initials(s.lead)}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-foreground">
            {s.lead} <span className="font-normal text-muted-foreground">· {s.company}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
              {s.stage}
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                tempColors[s.temperature],
              )}
            >
              {s.temperature}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">{s.context}</p>

      <div className="mt-3 rounded-lg border-l-2 border-primary bg-primary/5 p-4 text-sm text-foreground">
        {s.message}
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setVariant((v) => Math.max(0, v - 1))}
            className="rounded p-1 hover:bg-muted disabled:opacity-30"
            disabled={variant === 0}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span>Variação {variant + 1} de 3</span>
          <button
            onClick={() => setVariant((v) => Math.min(2, v + 1))}
            className="rounded p-1 hover:bg-muted disabled:opacity-30"
            disabled={variant === 2}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1">
          {s.strategies.map((st) => (
            <span
              key={st}
              className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground/70"
            >
              {st}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <button
          onClick={() => setReasoningOpen((o) => !o)}
          className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          💡 Por que esta mensagem?
          <ChevronDown className={cn("h-3 w-3 transition-transform", reasoningOpen && "rotate-180")} />
        </button>
        {reasoningOpen && (
          <p className="mt-1.5 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">
            {s.reasoning}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
        <Button variant="outline" size="sm" className="gap-1.5">
          <Pencil className="h-3.5 w-3.5" />
          Editar
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast("Regenerando...")}>
          <RotateCw className="h-3.5 w-3.5" />
          Regenerar
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          Agendar
        </Button>
        <Button size="sm" className="gap-1.5" onClick={() => toast.success("Mensagem enviada!")}>
          <Send className="h-3.5 w-3.5" />
          Enviar agora
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
