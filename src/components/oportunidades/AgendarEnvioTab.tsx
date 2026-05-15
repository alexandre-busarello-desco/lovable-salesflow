import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const steps = [
  "Destinatário",
  "Template",
  "Personalizar",
  "Quando enviar",
  "Revisar",
] as const;

export function AgendarEnvioTab({ onScheduled }: { onScheduled?: () => void }) {
  const [step, setStep] = useState(0);

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      toast.success("Agendamento criado com sucesso!");
      setStep(0);
      onScheduled?.();
    }
  };
  const back = () => step > 0 && setStep(step - 1);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-semibold text-foreground">Agendar novo envio</h3>
        <p className="text-sm text-muted-foreground">
          Escolha um destinatário, um template e defina quando a mensagem deve ser enviada via WhatsApp.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1 text-xs">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <div
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold",
                i <= step
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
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

      <div className="min-h-[260px] rounded-xl border border-border bg-card p-5 shadow-card">
        {step === 0 && (
          <div className="space-y-3">
            <Label>Buscar destinatários</Label>
            <Input placeholder="Digite o nome do lead..." />
            <p className="text-xs text-muted-foreground">Ou filtre por grupo:</p>
            <div className="flex flex-wrap gap-2">
              {["Por status", "Por tag", "Por stage", "Sem resposta há X dias"].map((g) => (
                <button
                  key={g}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs hover:bg-accent"
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-2">
            <Label>Selecionar template</Label>
            <Input placeholder="Buscar template..." />
            <div className="max-h-[200px] space-y-1 overflow-auto rounded-lg border border-border p-2">
              {[
                "Primeiro contato — Saudação",
                "Follow-up sem resposta — 3 dias",
                "Pós-proposta — Lembrete",
                "Quebra-objeção — Preço",
              ].map((t) => (
                <div
                  key={t}
                  className="cursor-pointer rounded-md p-2 text-sm hover:bg-muted"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-2">
            <Label>Pré-visualização da mensagem</Label>
            <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm">
              Oi Juliana, tudo bem? Vi que ainda não conseguimos conversar sobre nossa proposta. Quer que eu te chame em outro horário? 👋
            </div>
            <p className="text-xs text-muted-foreground">As variáveis foram preenchidas com os dados do destinatário.</p>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-3">
            <Label>Quando enviar?</Label>
            {["Em uma data específica", "Daqui a X dias úteis", "Se o lead não responder em X dias"].map(
              (o, idx) => (
                <label
                  key={o}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/40"
                >
                  <input type="radio" name="when" defaultChecked={idx === 0} />
                  <span className="text-sm">{o}</span>
                </label>
              ),
            )}
          </div>
        )}
        {step === 4 && (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold">Resumo</h4>
            <div className="space-y-1.5 rounded-lg border border-border bg-muted/30 p-4 text-muted-foreground">
              <div><span className="font-medium text-foreground">Destinatário:</span> Juliana Pires (Boreal Foods)</div>
              <div><span className="font-medium text-foreground">Template:</span> Follow-up sem resposta — 3 dias</div>
              <div><span className="font-medium text-foreground">Canal:</span> WhatsApp</div>
              <div><span className="font-medium text-foreground">Envio:</span> Amanhã às 09:00</div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2">
        {step > 0 && (
          <Button variant="outline" onClick={back}>
            Voltar
          </Button>
        )}
        <Button onClick={next}>
          {step === steps.length - 1 ? "Confirmar Agendamento" : "Continuar"}
        </Button>
      </div>
    </div>
  );
}
