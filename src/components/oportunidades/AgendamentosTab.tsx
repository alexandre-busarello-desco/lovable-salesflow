import { useState } from "react";
import { MoreHorizontal, MessageCircle, Calendar as CalIcon, List, X, User, Building2, Clock, FileText, Radio, AlertCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { schedules, statusColors, type Schedule, type ScheduleStatus } from "./data";

const filters = ["Status", "Responsável", "Template"];

const initials = (n: string) =>
  n.split(" ").slice(0, 2).map((s) => s[0]).join("").toUpperCase();

export function AgendamentosTab() {
  const [view, setView] = useState<"lista" | "calendario">("lista");
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const openDetails = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <DropdownMenu key={f}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs">
                  {f}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Todos</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Button variant="outline" size="sm" className="text-xs">
            Período
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-border bg-card p-1 shadow-card">
            <button
              onClick={() => setView("lista")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
                view === "lista" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <List className="h-3.5 w-3.5" />
              Lista
            </button>
            <button
              onClick={() => setView("calendario")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
                view === "calendario"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground",
              )}
            >
              <CalIcon className="h-3.5 w-3.5" />
              Calendário
            </button>
          </div>
        </div>
      </div>

      {view === "lista" ? (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="whitespace-nowrap px-4 py-3 text-left">Status</th>
                  <th className="whitespace-nowrap px-4 py-3 text-left">Destinatário</th>
                  <th className="whitespace-nowrap px-4 py-3 text-left">Template</th>
                  <th className="whitespace-nowrap px-4 py-3 text-left">Envio</th>
                  <th className="whitespace-nowrap px-4 py-3 text-left">Por</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((s) => {
                  return (
                    <tr key={s.id} className="border-t border-border hover:bg-muted/30">
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                            statusColors[s.status as ScheduleStatus],
                          )}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                            {initials(s.recipient)}
                          </div>
                          <div className="min-w-0">
                            <div className="whitespace-nowrap font-medium text-foreground">{s.recipient}</div>
                            <div className="truncate text-xs text-muted-foreground">{s.company}</div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium" title={s.template}>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{s.template}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                        {s.when}
                        {s.note && <div className="text-xs text-destructive">motivo: {s.note}</div>}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{s.createdBy}</td>
                      <td className="px-4 py-3 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="rounded p-1 hover:bg-muted">
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => openDetails(s)}>Ver detalhes</DropdownMenuItem>
                            <DropdownMenuItem>Editar</DropdownMenuItem>
                            <DropdownMenuItem>Pausar</DropdownMenuItem>
                            <DropdownMenuItem>Reagendar</DropdownMenuItem>
                            <DropdownMenuItem>Duplicar</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Cancelar</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <CalendarView />
      )}

      <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
        <SheetContent className="w-full sm:max-w-md">
          {selectedSchedule && (
            <div className="flex h-full flex-col">
              <SheetHeader className="space-y-1 pb-4">
                <SheetTitle className="text-lg">Detalhes do Envio</SheetTitle>
                <SheetDescription>
                  Informações completas do agendamento
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto py-4">
                {/* Status */}
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full border px-3 py-1 text-xs font-semibold",
                      statusColors[selectedSchedule.status as ScheduleStatus],
                    )}
                  >
                    {selectedSchedule.status}
                  </span>
                </div>

                {/* Destinatário */}
                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Destinatário
                  </label>
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                      {initials(selectedSchedule.recipient)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-medium text-foreground">
                        <User className="h-3.5 w-3.5 text-muted-foreground" />
                        {selectedSchedule.recipient}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5" />
                        {selectedSchedule.company}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Template */}
                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Template
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    {selectedSchedule.template}
                  </div>
                </div>

                {/* Canal */}
                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Canal
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <Radio className="h-4 w-4 text-muted-foreground" />
                    {selectedSchedule.channel}
                  </div>
                </div>

                {/* Data/Hora */}
                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Envio programado
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    {selectedSchedule.when}
                  </div>
                </div>

                {/* Criado por */}
                <div className="space-y-1">
                  <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Criado por
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3 text-sm">
                    <Send className="h-4 w-4 text-muted-foreground" />
                    {selectedSchedule.createdBy}
                  </div>
                </div>

                {/* Nota / motivo */}
                {selectedSchedule.note && (
                  <div className="space-y-1">
                    <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Observação
                    </label>
                    <div className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      {selectedSchedule.note}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function CalendarView() {
  const days = Array.from({ length: 35 }, (_, i) => i - 2);
  const events: Record<number, { title: string; color: string }[]> = {
    3: [{ title: "Juliana Pires", color: "bg-amber-100 text-amber-700" }],
    5: [{ title: "Patrícia Souza", color: "bg-amber-100 text-amber-700" }],
    8: [{ title: "Eduardo Martins", color: "bg-amber-100 text-amber-700" }],
    12: [
      { title: "Felipe Ribeiro", color: "bg-amber-100 text-amber-700" },
      { title: "Marina Costa", color: "bg-emerald-100 text-emerald-700" },
    ],
    15: [{ title: "Camila Rocha", color: "bg-emerald-100 text-emerald-700" }],
    20: [{ title: "Ricardo Almeida", color: "bg-blue-100 text-blue-700" }],
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Maio 2026</h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-[11px] text-muted-foreground">
        {["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"].map((d) => (
          <div key={d} className="px-2 py-1 font-semibold">
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          const valid = d > 0 && d <= 31;
          const dayEvents = events[d] ?? [];
          return (
            <div
              key={i}
              className={cn(
                "min-h-[80px] rounded-md border border-border p-1.5",
                !valid && "bg-muted/30 opacity-50",
              )}
            >
              <div className="text-xs font-medium text-foreground">{valid ? d : ""}</div>
              <div className="mt-1 space-y-0.5">
                {dayEvents.map((e, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "truncate rounded px-1.5 py-0.5 text-[10px] font-medium",
                      e.color,
                    )}
                    title={e.title}
                  >
                    {e.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
