import { useMemo, useState } from "react";
import { Search, Plus, MoreHorizontal, MessageCircle, Mail, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  templates as allTemplates,
  categoryColors,
  type Category,
  type Channel,
  type Template,
} from "./data";

const categories: ("Todas" | Category)[] = [
  "Todas",
  "Aquecimento",
  "Follow-up",
  "Reengajamento",
  "Negociação",
  "Proposta",
  "Pós-venda",
  "Datas especiais",
];
const channels: Channel[] = ["WhatsApp", "E-mail", "SMS"];
const sortOptions = ["Mais usado", "Mais recente", "Maior taxa de resposta"] as const;

const channelIcon = (c: Channel) =>
  c === "WhatsApp" ? MessageCircle : c === "E-mail" ? Mail : Smartphone;

export function TemplatesTab({ onOpen }: { onOpen: (t?: Template) => void }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"Todas" | Category>("Todas");
  const [chans, setChans] = useState<Channel[]>([]);
  const [sort, setSort] = useState<(typeof sortOptions)[number]>("Mais usado");

  const filtered = useMemo(() => {
    let list = allTemplates.filter((t) => {
      if (cat !== "Todas" && t.category !== cat) return false;
      if (chans.length && !chans.some((c) => t.channels.includes(c))) return false;
      if (query && !t.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    if (sort === "Mais usado") list = [...list].sort((a, b) => b.uses - a.uses);
    if (sort === "Maior taxa de resposta")
      list = [...list].sort((a, b) => b.responseRate - a.responseRate);
    return list;
  }, [query, cat, chans, sort]);

  const toggleChan = (c: Channel) =>
    setChans((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <aside className="w-full shrink-0 rounded-xl border border-border bg-card p-4 shadow-card lg:w-60">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar template..."
            className="pl-9"
          />
        </div>

        <div className="mt-5">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Categorias
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  cat === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Canal
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {channels.map((c) => (
              <button
                key={c}
                onClick={() => toggleChan(c)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  chans.includes(c)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Ordenar por
          </h4>
          <div className="space-y-1">
            {sortOptions.map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={cn(
                  "block w-full rounded-md px-2 py-1.5 text-left text-xs font-medium transition-colors",
                  sort === s
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span> templates
          </p>
          <Button onClick={() => onOpen()} className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Template
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => (
            <button
              key={t.id}
              onClick={() => onOpen(t)}
              className="group flex flex-col rounded-xl border border-border bg-card p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground">{t.name}</h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                    categoryColors[t.category],
                  )}
                >
                  {t.category}
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                {t.channels.map((c) => {
                  const Icon = channelIcon(c);
                  return <Icon key={c} className="h-3.5 w-3.5" />;
                })}
              </div>

              <div className="mt-3 line-clamp-3 rounded-lg bg-muted/70 p-3 text-xs text-muted-foreground">
                {t.message}
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {t.variables.slice(0, 4).map((v) => (
                  <span
                    key={v}
                    className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-mono text-accent-foreground"
                  >
                    {v}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
                <div className="flex gap-3">
                  <span>📊 Usado {t.uses}x</span>
                  <span className="text-success">✓ {t.responseRate}% resposta</span>
                </div>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    toast("Menu", { description: "Editar / Duplicar / Arquivar / Excluir" });
                  }}
                  className="rounded p-1 hover:bg-muted"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
