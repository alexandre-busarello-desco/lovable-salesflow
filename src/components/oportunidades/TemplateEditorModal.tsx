import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Channel, Template } from "./data";

const cats = ["Aquecimento", "Follow-up", "Reengajamento", "Negociação", "Proposta", "Pós-venda", "Datas especiais"];
const variables = ["{nome}", "{empresa}", "{cargo}", "{vendedor}", "{valor_negocio}", "{setor}", "{dias_sem_contato}", "{dias_envio_proposta}", "{desconto}", "{assunto}", "{solucao}"];

const sample: Record<string, string> = {
  "{nome}": "Juliana",
  "{empresa}": "Boreal Foods",
  "{cargo}": "Gerente Comercial",
  "{vendedor}": "Ana Silva",
  "{valor_negocio}": "R$ 24.000",
  "{setor}": "alimentos",
  "{dias_sem_contato}": "5",
  "{dias_envio_proposta}": "3",
  "{desconto}": "10",
  "{assunto}": "nossa proposta",
  "{solucao}": "o plano Pro",
};

const renderPreview = (msg: string) =>
  msg.replace(/\{[a-z_]+\}/g, (m) => sample[m] ?? m);

export function TemplateEditorModal({
  open,
  onClose,
  template,
}: {
  open: boolean;
  onClose: () => void;
  template?: Template;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(cats[0]);
  const [chans, setChans] = useState<Channel[]>(["WhatsApp"]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (open) {
      setName(template?.name ?? "");
      setCategory(template?.category ?? cats[0]);
      setChans(template?.channels ?? ["WhatsApp"]);
      setMessage(template?.message ?? "");
    }
  }, [open, template]);

  const toggle = (c: Channel) =>
    setChans((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const insertVar = (v: string) => setMessage((m) => m + " " + v);

  const save = () => {
    toast.success(template ? "Template atualizado" : "Template criado");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{template ? "Editar Template" : "Novo Template"}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <Label htmlFor="tmpl-name">Nome do template</Label>
              <Input id="tmpl-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
            </div>

            <div>
              <Label>Categoria</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="mt-1.5 w-full justify-between">
                    {category}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
                  {cats.map((c) => (
                    <DropdownMenuItem key={c} onClick={() => setCategory(c)}>
                      {c}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div>
              <Label>Canais</Label>
              <div className="mt-1.5 flex gap-2">
                {(["WhatsApp", "E-mail", "SMS"] as Channel[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggle(c)}
                    className={cn(
                      "rounded-md border px-3 py-1.5 text-sm",
                      chans.includes(c)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label>Conteúdo da mensagem</Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs">
                      Inserir variável
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {variables.map((v) => (
                      <DropdownMenuItem key={v} onClick={() => insertVar(v)}>
                        <span className="font-mono text-xs">{v}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={8}
                className="mt-1.5 font-mono text-sm"
              />
            </div>
          </div>

          <div>
            <Label>Pré-visualização</Label>
            <div className="mt-1.5 h-[400px] overflow-auto rounded-lg border border-border bg-muted/40 p-4">
              <div className="rounded-lg bg-card p-3 text-sm shadow-sm">
                {renderPreview(message) || (
                  <span className="text-muted-foreground">A mensagem aparecerá aqui...</span>
                )}
              </div>
              <p className="mt-3 text-[11px] text-muted-foreground">
                Dados de exemplo preenchidos automaticamente.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={save}>Salvar Template</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
