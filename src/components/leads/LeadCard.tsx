import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  fmtBRL,
  initials,
  ownerGradient,
  relativeTime,
  type Lead,
} from "./data";

const tempDot: Record<Lead["temperature"], string> = {
  quente: "bg-[#EF4444]",
  morno: "bg-[#F59E0B]",
  frio: "bg-[#3B82F6]",
};

interface Props {
  lead: Lead;
  onClick: () => void;
}

export function LeadCard({ lead, onClick }: Props) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: lead.id, data: { lead } });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        // Only trigger click if not from a drag
        if (!isDragging) onClick();
        e.stopPropagation();
      }}
      className={cn(
        "group relative cursor-grab touch-none rounded-xl border border-border bg-card p-3.5 shadow-card transition-all",
        "hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-foreground">
            {lead.name}
          </div>
          <div className="truncate text-xs text-muted-foreground">
            {lead.company}
          </div>
        </div>
        <span
          className={cn("mt-1 h-2.5 w-2.5 shrink-0 rounded-full", tempDot[lead.temperature])}
          title={lead.temperature}
        />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="text-base font-bold text-success">{fmtBRL(lead.value)}</div>
        {lead.outcome === "ganho" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-semibold text-success">
            <CheckCircle2 className="h-3 w-3" /> Ganho
          </span>
        )}
        {lead.outcome === "perdido" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive">
            <XCircle className="h-3 w-3" /> Perdido
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white",
              ownerGradient[lead.owner],
            )}
          >
            {initials(lead.owner)}
          </div>
          <span className="truncate text-xs text-muted-foreground">{lead.owner}</span>
        </div>
        <span className="shrink-0 text-[11px] text-muted-foreground">
          {relativeTime(lead.enteredAt)}
        </span>
      </div>
    </div>
  );
}
