import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
}

export function KpiCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  delta,
  positive,
}: KpiCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", iconBg)}>
          <Icon className={cn("h-5 w-5", iconColor)} />
        </div>
        <span
          className={cn(
            "inline-flex min-w-0 max-w-[65%] items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold leading-tight",
            positive
              ? "bg-success/10 text-success"
              : "bg-destructive/10 text-destructive",
          )}
        >
          {positive ? (
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          ) : (
            <ArrowDownRight className="h-3 w-3 shrink-0" />
          )}
          <span className="truncate">{delta}</span>
        </span>
      </div>
      <div className="mt-4 min-w-0">
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-2xl font-bold tracking-tight text-foreground">{value}</p>
      </div>
    </div>
  );
}
