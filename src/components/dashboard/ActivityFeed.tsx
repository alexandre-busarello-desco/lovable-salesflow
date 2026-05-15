import { CheckCircle2, Phone, Mail, Calendar, ClipboardList, PhoneOff, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { getActivities, type Range } from "./data";

type ActivityType = "deal" | "call" | "email" | "meeting" | "lead" | "missed";

const styles: Record<ActivityType, { icon: LucideIcon; bg: string; color: string }> = {
  deal: { icon: CheckCircle2, bg: "bg-success/10", color: "text-success" },
  call: { icon: Phone, bg: "bg-primary/10", color: "text-primary" },
  email: { icon: Mail, bg: "bg-blue-500/10", color: "text-blue-600" },
  meeting: { icon: Calendar, bg: "bg-amber-500/10", color: "text-amber-600" },
  lead: { icon: ClipboardList, bg: "bg-purple-500/10", color: "text-purple-600" },
  missed: { icon: PhoneOff, bg: "bg-destructive/10", color: "text-destructive" },
};

export function ActivityFeed({ range }: { range: Range }) {
  const items = getActivities(range);
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between px-5 py-4">
        <h3 className="text-base font-semibold text-foreground">Últimas Atividades</h3>
        <button className="text-sm font-medium text-primary hover:underline">Ver todas</button>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item, i) => {
          const s = styles[item.type];
          const Icon = s.icon;
          return (
            <li key={i} className="flex items-center gap-4 px-5 py-3.5">
              <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", s.bg)}>
                <Icon className={cn("h-5 w-5", s.color)} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm">
                  <span className="font-semibold text-foreground">{item.name}</span>
                  <span className="text-muted-foreground"> — {item.description}</span>
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
