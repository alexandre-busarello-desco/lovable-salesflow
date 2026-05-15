import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const steps = ["Gatilho", "Condições", "Ação", "Limites", "Nome"] as const;

const triggers = [
  "Lead ficou X dias sem responder",
  "Lead mudou para um stage específico",
  "X dias após envio de proposta",
  "Data de aniversário do contato",
  "Deal marcado como Ganho/Perdido",
  "Lead chegou de uma origem específica",
];

export function NovaAutomacaoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [trigger, setTrigger] = useState(triggers[0]);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [template, setTemplate] = useState("");
  const [delay, setDelay] = useState("");
  const [maxSends, setMaxSends] = useState(3);
  const [pauseOnReply, setPauseOnReply] = useState(true);
  const [name, setName] = useState("");

  const reset = () => {
    setStep(0);
    setTrigger(triggers[0]);
    setSelectedFilters([]);
    setTemplate("");
    setDelay("");
    setMaxSends(3);
    setPauseOnReply(true);
    setName("");
  };

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      toast.success("Automação criada com sucesso!");
      onClose();
      reset();
    }
  };

  const toggleFilter = (f: string) =>
    setSelectedFilters((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          onClose();
          reset();
        }
      }}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nova Automação</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-1 text-xs">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold",
                  i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                {i < step ? <Check className="h-3 w-3" /> : i + 1}
              </div>
              <span className={cn("font-medium", i === step ? "text-foreground" : "text-muted-foreground")}>
                {s}
              </span>
              {i < steps.length - 1 && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
            </div>
          ))}
        </div>

        <div className="min-h-[240px] py-2">
          {step === 0 && (
            <div className="space-y-2">
              <Label>Quando esta automação deve disparar?</Label>
              <div className="space-y-2">
                {triggers.map((t) => (
                  <label
                    key={t}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/40"
                  >
                    <input
                      type="radio"
                      name="trigger"
                      checked={trigger === t}
                      onChange={() => setTrigger(t)}
                    />
                    <span className="text-sm">{t}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-3">
              <Label>Filtros (opcionais)</Label>
              {["Stage", "Temperatura", "Valor estimado", "Responsável", "Tag"].map((f) => {
                const active = selectedFilters.includes(f);
                return (
                  <div key={f} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <span className="text-sm">{f}</span>
                    <Button
                      variant={active ? "default" : "outline"}
                      size="sm"
                      className="text-xs"
                      onClick={() => toggleFilter(f)}
                    >
                      {active ? "Adicionado" : "Adicionar"}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              <div>
                <Label>Selecionar template</Label>
                <Input
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  placeholder="Buscar template..."
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Canal de envio</Label>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-primary bg-primary/10 px-3 py-1.5 text-sm text-primary">
                  WhatsApp
                </div>
              </div>
              <div>
                <Label>Atraso opcional</Label>
                <Input
                  value={delay}
                  onChange={(e) => setDelay(e.target.value)}
                  placeholder="ex: enviar às 09:00"
                  className="mt-1.5"
                />
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-3">
              <div>
                <Label>Máximo de envios por lead</Label>
                <Input
                  type="number"
                  value={maxSends}
                  onChange={(e) => setMaxSends(Number(e.target.value))}
                  className="mt-1.5"
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={pauseOnReply}
                  onChange={(e) => setPauseOnReply(e.target.checked)}
                />{" "}
                Pausar automação se o lead responder
              </label>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-3">
              <Label>Nome da automação</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex: Reengajamento de leads frios"
              />
            </div>
          )}
        </div>

        <DialogFooter>
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
              Voltar
            </Button>
          )}
          <Button onClick={next}>{step === steps.length - 1 ? "Salvar Automação" : "Continuar"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
