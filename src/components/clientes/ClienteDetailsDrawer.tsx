import { Link } from "@tanstack/react-router";
import { Mail, Phone, Building2, User, DollarSign, Package, Clock, Star } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { initials, statusLabel, statusClasses, fmtBRL, type Cliente } from "./data";

export function ClienteDetailsDrawer({
  cliente,
  open,
  onClose,
}: {
  cliente: Cliente | null;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg">
        {cliente && (
          <>
            <SheetHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-sm font-bold text-white">
                  {initials(cliente.name)}
                </div>
                <div className="min-w-0">
                  <SheetTitle className="truncate">{cliente.name}</SheetTitle>
                  <SheetDescription className="truncate">
                    {cliente.role ?? "Contato"} • {cliente.company}
                  </SheetDescription>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                  statusClasses[cliente.status],
                )}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {statusLabel[cliente.status]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-foreground">
                  Plano {cliente.plan}
                </span>
              </div>
            </SheetHeader>

            <div className="mt-6 space-y-5">
              <Section title="Informações de Contato">
                <Row icon={Mail} label="E-mail" value={cliente.email} />
                <Row icon={Phone} label="Telefone" value={cliente.phone ?? "—"} />
                <Row icon={Building2} label="Empresa" value={cliente.company} />
                <Row icon={User} label="Responsável" value={cliente.owner} />
              </Section>

              <Section title="Conta">
                <Row icon={DollarSign} label="Valor Mensal" value={fmtBRL(cliente.monthly)} />
                <Row icon={Package} label="Plano" value={cliente.plan} />
                <Row icon={Clock} label="Último Contato" value={cliente.lastContact} />
                {cliente.healthScore != null && (
                  <Row icon={Star} label="Health Score" value={`${cliente.healthScore}/100`} />
                )}
              </Section>

              {cliente.description && (
                <Section title="Sobre">
                  <p className="text-sm leading-relaxed text-muted-foreground">{cliente.description}</p>
                </Section>
              )}
            </div>

            <div className="mt-6 flex gap-2">
              <Button asChild className="flex-1">
                <Link to="/clientes/$id" params={{ id: cliente.id }} onClick={onClose}>
                  Abrir perfil completo
                </Link>
              </Button>
              <Button variant="outline" onClick={onClose}>Fechar</Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h4>
      <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-3">{children}</div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}
