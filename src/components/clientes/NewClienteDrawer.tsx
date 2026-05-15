import { useEffect, useState } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Building2, User } from "lucide-react";
import type { Cliente, ClienteStatus } from "./data";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (cliente: Cliente) => void;
}

const planOptions: Cliente["plan"][] = ["Starter", "Pro", "Enterprise"];
const ownerOptions: Cliente["owner"][] = ["Ana Silva", "João Pedro", "Marina Souza"];
const statusOptions: { value: ClienteStatus; label: string }[] = [
  { value: "ativo", label: "Ativo" },
  { value: "vip", label: "VIP" },
  { value: "risco", label: "Em risco" },
  { value: "inativo", label: "Inativo" },
];

const planValue: Record<Cliente["plan"], number> = {
  Starter: 1200,
  Pro: 4500,
  Enterprise: 12000,
};

const empty = (): Omit<Cliente, "id" | "lastContact"> => ({
  name: "",
  email: "",
  company: "",
  plan: "Pro",
  monthly: planValue.Pro,
  owner: "Ana Silva",
  status: "ativo",
  role: "",
  phone: "",
});

export function NewClienteDrawer({ open, onClose, onCreate }: Props) {
  const [draft, setDraft] = useState(empty());

  useEffect(() => {
    if (open) setDraft(empty());
  }, [open]);

  const update = <K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim()) {
      toast.error("Informe o nome do cliente");
      return;
    }
    if (!draft.company.trim()) {
      toast.error("Informe a empresa");
      return;
    }
    if (!draft.email.trim()) {
      toast.error("Informe o e-mail");
      return;
    }
    const newCliente: Cliente = {
      ...draft,
      id: `c${Date.now()}`,
      lastContact: "agora",
    };
    onCreate(newCliente);
    toast.success("Cliente criado com sucesso");
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-[520px]"
      >
        <form onSubmit={handleSubmit} className="flex h-full flex-col">
          {/* Header */}
          <div className="border-b border-border px-6 py-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Novo cliente
            </div>
            <h2 className="mt-1 text-2xl font-bold text-foreground">
              Cadastrar cliente
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Preencha os dados para adicionar um novo cliente à sua base.
            </p>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            <Section icon={User} title="Contato">
              <Field label="Nome completo *">
                <Input
                  value={draft.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Ex.: Maria Silva"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="E-mail *">
                  <Input
                    type="email"
                    value={draft.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="maria@empresa.com"
                  />
                </Field>
                <Field label="Telefone">
                  <Input
                    value={draft.phone ?? ""}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="(11) 99999-9999"
                  />
                </Field>
              </div>
              <Field label="Cargo">
                <Input
                  value={draft.role ?? ""}
                  onChange={(e) => update("role", e.target.value)}
                  placeholder="Ex.: Diretora de Marketing"
                />
              </Field>
            </Section>

            <Section icon={Building2} title="Empresa">
              <Field label="Empresa *">
                <Input
                  value={draft.company}
                  onChange={(e) => update("company", e.target.value)}
                  placeholder="Ex.: Empresa Ltda"
                />
              </Field>
            </Section>

            <Section title="Contrato">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Plano">
                  <Select
                    value={draft.plan}
                    onValueChange={(v) => {
                      const plan = v as Cliente["plan"];
                      setDraft((d) => ({ ...d, plan, monthly: planValue[plan] }));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {planOptions.map((p) => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Valor mensal (R$)">
                  <Input
                    type="number"
                    min={0}
                    value={draft.monthly}
                    onChange={(e) => update("monthly", Number(e.target.value) || 0)}
                  />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Responsável">
                  <Select
                    value={draft.owner}
                    onValueChange={(v) => update("owner", v as Cliente["owner"])}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ownerOptions.map((o) => (
                        <SelectItem key={o} value={o}>{o}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Status">
                  <Select
                    value={draft.status}
                    onValueChange={(v) => update("status", v as ClienteStatus)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </Section>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 border-t border-border bg-card px-6 py-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Criar cliente</Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}
