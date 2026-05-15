export type Range = "Hoje" | "7 dias" | "30 dias" | "90 dias";

export const ranges: Range[] = ["Hoje", "7 dias", "30 dias", "90 dias"];

export interface Kpis {
  receita: string;
  receitaDelta: string;
  receitaPositive: boolean;
  conversao: string;
  conversaoDelta: string;
  conversaoPositive: boolean;
  potencial: string;
  potencialDelta: string;
  potencialPositive: boolean;
  leads: string;
  leadsDelta: string;
  leadsPositive: boolean;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
}
export interface LeadsPoint {
  label: string;
  leads: number;
  conversoes: number;
}

export interface Activity {
  type: "deal" | "call" | "email" | "meeting" | "lead" | "missed";
  name: string;
  description: string;
  time: string;
}

const fmtBRL = (n: number) =>
  `R$ ${n.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`;

const allActivities: Activity[] = [
  { type: "deal", name: "Ricardo Almeida", description: "Negócio fechado: Plano Enterprise R$ 12.000/mês", time: "há 20 min" },
  { type: "call", name: "Marina Costa", description: "Ligação realizada — Demonstração agendada", time: "há 1h" },
  { type: "email", name: "Tech Solutions Ltda", description: "Proposta enviada por e-mail", time: "há 2h" },
  { type: "meeting", name: "Bruno Ferreira", description: "Reunião de follow-up concluída", time: "há 3h" },
  { type: "lead", name: "Carla Mendes", description: "Novo lead via formulário do site", time: "há 5h" },
  { type: "missed", name: "Gustavo Lima", description: "Tentativa de contato — sem resposta", time: "há 6h" },
  { type: "deal", name: "Patrícia Souza", description: "Negócio fechado: Plano Pro R$ 4.500/mês", time: "ontem" },
  { type: "email", name: "Inova Digital", description: "Contrato assinado e enviado", time: "há 2 dias" },
  { type: "call", name: "Felipe Rocha", description: "Reunião de qualificação concluída", time: "há 4 dias" },
  { type: "lead", name: "Juliana Prado", description: "Novo lead via campanha LinkedIn", time: "há 1 semana" },
  { type: "meeting", name: "Globex Corp", description: "Apresentação de proposta agendada", time: "há 2 semanas" },
  { type: "deal", name: "Acme Indústria", description: "Renovação anual confirmada R$ 96.000", time: "há 3 semanas" },
];

const revenueByRange: Record<Range, RevenuePoint[]> = {
  "Hoje": [
    { label: "08h", revenue: 1200 },
    { label: "10h", revenue: 2800 },
    { label: "12h", revenue: 1900 },
    { label: "14h", revenue: 4200 },
    { label: "16h", revenue: 3100 },
    { label: "18h", revenue: 2600 },
  ],
  "7 dias": [
    { label: "Seg", revenue: 18200 },
    { label: "Ter", revenue: 21500 },
    { label: "Qua", revenue: 19800 },
    { label: "Qui", revenue: 24600 },
    { label: "Sex", revenue: 26800 },
    { label: "Sáb", revenue: 12400 },
    { label: "Dom", revenue: 8900 },
  ],
  "30 dias": [
    { label: "S1", revenue: 62000 },
    { label: "S2", revenue: 71500 },
    { label: "S3", revenue: 68200 },
    { label: "S4", revenue: 82800 },
  ],
  "90 dias": [
    { label: "Abr", revenue: 246000 },
    { label: "Mai", revenue: 268000 },
    { label: "Jun", revenue: 284500 },
  ],
};

const leadsByRange: Record<Range, LeadsPoint[]> = {
  "Hoje": [
    { label: "08h", leads: 4, conversoes: 1 },
    { label: "10h", leads: 9, conversoes: 2 },
    { label: "12h", leads: 6, conversoes: 1 },
    { label: "14h", leads: 12, conversoes: 4 },
    { label: "16h", leads: 10, conversoes: 3 },
    { label: "18h", leads: 7, conversoes: 2 },
  ],
  "7 dias": [
    { label: "Seg", leads: 38, conversoes: 9 },
    { label: "Ter", leads: 45, conversoes: 12 },
    { label: "Qua", leads: 41, conversoes: 10 },
    { label: "Qui", leads: 52, conversoes: 14 },
    { label: "Sex", leads: 58, conversoes: 16 },
    { label: "Sáb", leads: 22, conversoes: 5 },
    { label: "Dom", leads: 18, conversoes: 3 },
  ],
  "30 dias": [
    { label: "S1", leads: 95, conversoes: 22 },
    { label: "S2", leads: 108, conversoes: 27 },
    { label: "S3", leads: 102, conversoes: 25 },
    { label: "S4", leads: 124, conversoes: 33 },
  ],
  "90 dias": [
    { label: "Abr", leads: 365, conversoes: 88 },
    { label: "Mai", leads: 388, conversoes: 95 },
    { label: "Jun", leads: 412, conversoes: 102 },
  ],
};

const kpisByRange: Record<Range, Kpis> = {
  "Hoje": {
    receita: fmtBRL(15800), receitaDelta: "+4,1%", receitaPositive: true,
    conversao: "21,3%", conversaoDelta: "+1,2%", conversaoPositive: true,
    potencial: "12", potencialDelta: "+2", potencialPositive: true,
    leads: "48", leadsDelta: "+6", leadsPositive: true,
  },
  "7 dias": {
    receita: fmtBRL(132200), receitaDelta: "+8,7%", receitaPositive: true,
    conversao: "22,9%", conversaoDelta: "+2,1%", conversaoPositive: true,
    potencial: "64", potencialDelta: "-3", potencialPositive: false,
    leads: "274", leadsDelta: "+18", leadsPositive: true,
  },
  "30 dias": {
    receita: fmtBRL(284500), receitaDelta: "+12,4%", receitaPositive: true,
    conversao: "24,7%", conversaoDelta: "+3,2%", conversaoPositive: true,
    potencial: "138", potencialDelta: "-5", potencialPositive: false,
    leads: "412", leadsDelta: "+28", leadsPositive: true,
  },
  "90 dias": {
    receita: fmtBRL(798500), receitaDelta: "+18,9%", receitaPositive: true,
    conversao: "23,8%", conversaoDelta: "+4,5%", conversaoPositive: true,
    potencial: "342", potencialDelta: "+22", potencialPositive: true,
    leads: "1.165", leadsDelta: "+96", leadsPositive: true,
  },
};

const activitiesByRange: Record<Range, Activity[]> = {
  "Hoje": allActivities.slice(0, 4),
  "7 dias": allActivities.slice(0, 6),
  "30 dias": allActivities.slice(0, 8),
  "90 dias": allActivities,
};

export const getKpis = (r: Range) => kpisByRange[r];
export const getRevenue = (r: Range) => revenueByRange[r];
export const getLeads = (r: Range) => leadsByRange[r];
export const getActivities = (r: Range) => activitiesByRange[r];
