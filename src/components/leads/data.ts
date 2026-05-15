export type Temperature = "quente" | "morno" | "frio";
export type Outcome = "ganho" | "perdido";
export type StageId = "novos" | "avaliacao" | "proposta" | "negociacao" | "fechado";

export type LeadStatus =
  | "Novo"
  | "Em avaliação"
  | "Em proposta"
  | "Em negociação"
  | "Ganho"
  | "Perdido";

export type Origem =
  | "Prospecção ativa"
  | "Site"
  | "Indicação"
  | "Evento"
  | "LinkedIn"
  | "Outro";

export type Owner = "Ana Costa" | "Bruno Lima" | "Carla Mendes";

export interface Activity {
  id: string;
  type: "Ligação" | "E-mail" | "Reunião" | "Proposta" | "Nota";
  description: string;
  author: string;
  time: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  cargo?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  value: number;
  owner: Owner;
  origem: Origem;
  status: LeadStatus;
  stage: StageId;
  temperature: Temperature;
  outcome?: Outcome;
  notes?: string;
  enteredAt: number; // ms timestamp when entered current stage
  activities: Activity[];
}

export interface Stage {
  id: StageId;
  title: string;
  defaultStatus: LeadStatus;
}

export const stages: Stage[] = [
  { id: "novos", title: "Novos Contatos", defaultStatus: "Novo" },
  { id: "avaliacao", title: "Avaliação", defaultStatus: "Em avaliação" },
  { id: "proposta", title: "Proposta", defaultStatus: "Em proposta" },
  { id: "negociacao", title: "Negociação", defaultStatus: "Em negociação" },
  { id: "fechado", title: "Fechado", defaultStatus: "Ganho" },
];

export const owners: Owner[] = ["Ana Costa", "Bruno Lima", "Carla Mendes"];
export const origens: Origem[] = [
  "Prospecção ativa",
  "Site",
  "Indicação",
  "Evento",
  "LinkedIn",
  "Outro",
];

export const fmtBRL = (n: number) =>
  n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

export const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const ownerGradient: Record<string, string> = {
  "Ana Costa": "from-emerald-400 to-emerald-600",
  "Bruno Lima": "from-amber-400 to-orange-500",
  "Carla Mendes": "from-purple-400 to-purple-600",
};

const DAY = 1000 * 60 * 60 * 24;
const HOUR = 1000 * 60 * 60;
const now = Date.now();

const ago = (label: string): number => {
  // labels: "há 4d", "há 6d", "há 1sem", "há 2sem", "ontem", "há 2d", "há 3d", "há 5h", "hoje"
  if (label === "hoje") return now - 2 * HOUR;
  if (label === "ontem") return now - 1 * DAY;
  const d = label.match(/há (\d+)d/);
  if (d) return now - parseInt(d[1]) * DAY;
  const h = label.match(/há (\d+)h/);
  if (h) return now - parseInt(h[1]) * HOUR;
  const w = label.match(/há (\d+)sem/);
  if (w) return now - parseInt(w[1]) * 7 * DAY;
  return now;
};

export const relativeTime = (ts: number): string => {
  const diff = Date.now() - ts;
  if (diff < HOUR) return "agora";
  if (diff < DAY) {
    const h = Math.floor(diff / HOUR);
    if (h < 6) return `há ${h}h`;
    return "hoje";
  }
  if (diff < 2 * DAY) return "ontem";
  const days = Math.floor(diff / DAY);
  if (days < 7) return `há ${days}d`;
  const weeks = Math.floor(days / 7);
  return `há ${weeks}sem`;
};

export const durationLabel = (ms: number): string => {
  if (ms < HOUR) return "alguns minutos";
  if (ms < DAY) {
    const h = Math.floor(ms / HOUR);
    if (h < 6) return "algumas horas";
    return "menos de um dia";
  }
  if (ms < 2 * DAY) return "1 dia";
  const days = Math.floor(ms / DAY);
  if (days < 7) return `${days} dias`;
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return "1 semana";
  return `${weeks} semanas`;
};

export const initialLeads: Lead[] = [
  // Novos Contatos
  { id: "l1", name: "Juliana Pires", company: "Boreal Foods", cargo: "Diretora de Compras", email: "juliana@borealfoods.com.br", phone: "(11) 98123-4567", value: 9500, owner: "Ana Costa", origem: "Site", status: "Novo", stage: "novos", temperature: "frio", enteredAt: ago("há 4d"),
    activities: [
      { id: "a1", type: "Ligação", description: "Primeira ligação de descoberta", author: "Ana Costa", time: "há 1sem" },
      { id: "a2", type: "E-mail", description: "E-mail com material institucional", author: "Ana Costa", time: "há 6d" },
      { id: "a3", type: "Reunião", description: "Reunião de diagnóstico via Google Meet", author: "Bruno Lima", time: "há 3d" },
      { id: "a4", type: "Proposta", description: "Proposta comercial v1 enviada", author: "Bruno Lima", time: "ontem" },
    ] },
  { id: "l2", name: "Isabela Nunes", company: "Lumen Educação", value: 11200, owner: "Bruno Lima", origem: "LinkedIn", status: "Novo", stage: "novos", temperature: "frio", enteredAt: ago("há 6d"), activities: [] },
  { id: "l3", name: "Beatriz Lopes", company: "Nova Mídia", value: 7800, owner: "Ana Costa", origem: "Indicação", status: "Novo", stage: "novos", temperature: "frio", enteredAt: ago("há 1sem"), activities: [] },
  { id: "l4", name: "Larissa Ferreira", company: "Pontes & Cia", value: 14600, owner: "Carla Mendes", origem: "Prospecção ativa", status: "Novo", stage: "novos", temperature: "morno", enteredAt: ago("há 2sem"), activities: [] },
  // Avaliação
  { id: "l5", name: "Patrícia Souza", company: "Vortex Logística", value: 18200, owner: "Bruno Lima", origem: "Site", status: "Em avaliação", stage: "avaliacao", temperature: "morno", enteredAt: ago("ontem"), activities: [] },
  { id: "l6", name: "Camila Rocha", company: "Skyline Ventures", value: 15400, owner: "Carla Mendes", origem: "Evento", status: "Em avaliação", stage: "avaliacao", temperature: "morno", enteredAt: ago("há 2d"), activities: [] },
  { id: "l7", name: "Fernanda Dias", company: "Atlas Mobilidade", value: 19200, owner: "Carla Mendes", origem: "LinkedIn", status: "Em avaliação", stage: "avaliacao", temperature: "morno", enteredAt: ago("há 3d"), activities: [] },
  // Proposta
  { id: "l8", name: "Eduardo Martins", company: "Helix Pharma", value: 42000, owner: "Carla Mendes", origem: "Indicação", status: "Em proposta", stage: "proposta", temperature: "quente", enteredAt: ago("há 5h"), activities: [] },
  { id: "l9", name: "Felipe Ribeiro", company: "Quanta Energia", value: 23800, owner: "Ana Costa", origem: "Site", status: "Em proposta", stage: "proposta", temperature: "morno", enteredAt: ago("ontem"), activities: [] },
  { id: "l10", name: "Thiago Vasconcelos", company: "Delta Seguros", value: 38400, owner: "Bruno Lima", origem: "Prospecção ativa", status: "Em proposta", stage: "proposta", temperature: "quente", enteredAt: ago("ontem"), activities: [] },
  // Negociação
  { id: "l11", name: "Ricardo Almeida", company: "Nimbus Tech", value: 28500, owner: "Ana Costa", origem: "LinkedIn", status: "Em negociação", stage: "negociacao", temperature: "quente", enteredAt: ago("hoje"), activities: [] },
  { id: "l12", name: "Rafael Borges", company: "Orion Construtora", value: 51000, owner: "Carla Mendes", origem: "Indicação", status: "Em negociação", stage: "negociacao", temperature: "morno", enteredAt: ago("ontem"), activities: [] },
  { id: "l13", name: "Gustavo Andrade", company: "Polaris Saúde", value: 33000, owner: "Ana Costa", origem: "Evento", status: "Em negociação", stage: "negociacao", temperature: "quente", enteredAt: ago("há 2d"), activities: [] },
  // Fechado
  { id: "l14", name: "Marina Costa", company: "Inova Digital", value: 54000, owner: "Ana Costa", origem: "Site", status: "Ganho", stage: "fechado", temperature: "quente", outcome: "ganho", enteredAt: ago("há 1sem"), activities: [] },
  { id: "l15", name: "Henrique Tavares", company: "Zenith Tech", value: 33300, owner: "Bruno Lima", origem: "Prospecção ativa", status: "Perdido", stage: "fechado", temperature: "frio", outcome: "perdido", enteredAt: ago("há 2sem"), activities: [] },
];
