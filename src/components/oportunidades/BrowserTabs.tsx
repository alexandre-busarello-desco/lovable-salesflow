import { Plus, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BrowserTab {
  id: string;
  label: string;
  icon: LucideIcon;
  closable?: boolean;
}

interface Props {
  tabs: BrowserTab[];
  active: string;
  onSelect: (id: string) => void;
  onClose?: (id: string) => void;
  onAdd?: () => void;
}

export function BrowserTabs({ tabs, active, onSelect, onClose, onAdd }: Props) {
  return (
    <div className="flex items-end gap-1 overflow-x-auto border-b border-border whitespace-nowrap">
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={cn(
              "group relative flex shrink-0 items-center gap-2 rounded-t-lg border border-b-0 px-4 py-2.5 text-sm font-medium transition-colors -mb-px whitespace-nowrap",
              isActive
                ? "border-border bg-card text-foreground shadow-sm"
                : "border-transparent bg-muted/60 text-muted-foreground hover:bg-muted",
            )}
          >
            {isActive && (
              <span className="absolute inset-x-2 top-0 h-0.5 rounded-full bg-primary" />
            )}
            <t.icon className="h-4 w-4" />
            <span>{t.label}</span>
            {t.closable && onClose && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(t.id);
                }}
                className="ml-1 flex h-4 w-4 items-center justify-center rounded text-muted-foreground hover:bg-border hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </span>
            )}
          </button>
        );
      })}
      {onAdd && (
        <button
          onClick={onAdd}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="Adicionar visualização"
        >
          <Plus className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
