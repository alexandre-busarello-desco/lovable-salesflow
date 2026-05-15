import { useState } from "react";
import { Plus, Pencil, Copy, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { automations as initial } from "./data";

export function AutomacoesTab({ onNew }: { onNew: () => void }) {
  const [list, setList] = useState(initial);

  const toggle = (id: string) => {
    setList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)),
    );
    const item = list.find((a) => a.id === id);
    if (item) toast(item.active ? "Automação desativada" : "Automação ativada");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{list.length}</span> automações configuradas
        </p>
        <Button onClick={onNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Nova Automação
        </Button>
      </div>

      <div className="grid gap-3">
        {list.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border border-border bg-card p-5 shadow-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{a.name}</h3>
                  <span
                    className={
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold " +
                      (a.active
                        ? "bg-success/15 text-success"
                        : "bg-muted text-muted-foreground")
                    }
                  >
                    {a.active ? "ATIVA" : "INATIVA"}
                  </span>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/80">Quando:</span> {a.trigger}
                </div>
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/80">Ação:</span> {a.action}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {a.filters.map((f) => (
                    <span
                      key={f}
                      className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{a.stats}</p>
              </div>

              <div className="flex flex-col items-end gap-3">
                <Switch checked={a.active} onCheckedChange={() => toggle(a.id)} />
                <div className="flex items-center gap-1 text-muted-foreground">
                  <button className="rounded p-1.5 hover:bg-muted hover:text-foreground" aria-label="Editar">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1.5 hover:bg-muted hover:text-foreground" aria-label="Duplicar">
                    <Copy className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1.5 hover:bg-muted hover:text-destructive" aria-label="Excluir">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
