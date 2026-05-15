import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ranges, type Range } from "./data";

interface TopBarProps {
  range: Range;
  onRangeChange: (r: Range) => void;
}

export function TopBar({ range, onRangeChange }: TopBarProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Visão geral do desempenho de vendas</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-1 shadow-card">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                range === r
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nova Atividade
        </Button>
      </div>
    </div>
  );
}
