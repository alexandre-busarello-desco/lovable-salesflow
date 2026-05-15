import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { LeadCard } from "./LeadCard";
import { fmtBRL, type Lead, type Stage } from "./data";

interface Props {
  stage: Stage;
  leads: Lead[];
  onCardClick: (lead: Lead) => void;
}

export function KanbanColumn({ stage, leads, onCardClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });
  const total = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="flex w-80 shrink-0 flex-col">
      <div
        ref={setNodeRef}
        className={cn(
          "flex flex-1 flex-col rounded-xl bg-[#F5F5F7] p-3 transition-colors",
          isOver && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        )}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 mb-3 border-b border-border/60 bg-[#F5F5F7] pb-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">{stage.title}</h3>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-2 text-[11px] font-semibold text-foreground">
              {leads.length}
            </span>
          </div>
          <div className="mt-1 text-sm font-semibold text-success">{fmtBRL(total)}</div>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-2.5 min-h-[80px]">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} onClick={() => onCardClick(lead)} />
          ))}
          {leads.length === 0 && (
            <div
              className={cn(
                "rounded-lg border-2 border-dashed py-8 text-center text-xs text-muted-foreground transition-colors",
                isOver ? "border-primary bg-primary/5" : "border-border",
              )}
            >
              Solte aqui
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
