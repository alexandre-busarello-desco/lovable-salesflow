export type ClienteStatus = "ativo" | "vip" | "risco" | "inativo";

export interface Cliente {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: "Starter" | "Pro" | "Enterprise";
  monthly: number;
  owner: "Ana Silva" | "João Pedro" | "Marina Souza";
  status: ClienteStatus;
  lastContact: string;
  // profile-only
  role?: string;
  phone?: string;
  linkedin?: string;
  website?: string;
  address?: string;
  cnpj?: string;
  sector?: string;
  size?: string;
  revenue?: string;
  founded?: string;
  description?: string;
  totalInvested?: string;
  totalDelta?: string;
  contracts?: number;
  nextRenewal?: string;
  healthScore?: number;
  since?: string;
  nextFollowup?: string;
  renewalDate?: string;
}

export const clientes: Cliente[] = [
  { id: "1", name: "Ricardo Almeida", email: "ricardo.almeida@techsolutions.com.br", company: "Tech Solutions Ltda", plan: "Enterprise", monthly: 12000, owner: "Ana Silva", status: "vip", lastContact: "há 20 min",
    role: "CEO", phone: "(11) 98765-4321", linkedin: "linkedin.com/in/ricardoalmeida", website: "techsolutions.com.br", address: "Av. Paulista, 1578 — São Paulo, SP", cnpj: "12.345.678/0001-90",
    sector: "Tecnologia / SaaS", size: "150-500 funcionários", revenue: "R$ 50M - R$ 100M", founded: "2015",
    description: "Empresa líder em soluções SaaS para gestão empresarial, atendendo mais de 2.000 clientes em todo o Brasil. Reconhecida por sua inovação contínua e excelência no atendimento.",
    totalInvested: "R$ 145.800", totalDelta: "+R$ 12.000 este mês", contracts: 3, nextRenewal: "15 dias", healthScore: 92,
    since: "15/03/2023", nextFollowup: "22/05/2026", renewalDate: "30/05/2026" },
  { id: "2", name: "Marina Costa", email: "marina.costa@inovadigital.com", company: "Inova Digital", plan: "Pro", monthly: 4500, owner: "Ana Silva", status: "ativo", lastContact: "há 1h" },
  { id: "3", name: "Bruno Ferreira", email: "bruno@ferreiraconsultoria.com.br", company: "Ferreira Consultoria", plan: "Pro", monthly: 4500, owner: "João Pedro", status: "ativo", lastContact: "há 3h" },
  { id: "4", name: "Patrícia Souza", email: "patricia@psmarketing.com.br", company: "PS Marketing", plan: "Pro", monthly: 4500, owner: "Marina Souza", status: "ativo", lastContact: "ontem" },
  { id: "5", name: "Carlos Mendonça", email: "carlos@mendoncacia.com.br", company: "Mendonça & Cia", plan: "Enterprise", monthly: 12000, owner: "Ana Silva", status: "vip", lastContact: "há 2 dias" },
  { id: "6", name: "Juliana Reis", email: "juliana@reistec.com.br", company: "Reis Tecnologia", plan: "Starter", monthly: 1200, owner: "João Pedro", status: "risco", lastContact: "há 5 dias" },
  { id: "7", name: "Fernando Lima", email: "fernando@fllogistica.com.br", company: "FL Logística", plan: "Pro", monthly: 4500, owner: "Marina Souza", status: "ativo", lastContact: "há 1 semana" },
  { id: "8", name: "Camila Rodrigues", email: "camila@cradvocacia.com.br", company: "CR Advocacia", plan: "Starter", monthly: 1200, owner: "Ana Silva", status: "ativo", lastContact: "há 1 semana" },
  { id: "9", name: "Gustavo Oliveira", email: "gustavo@goimoveis.com.br", company: "GO Imóveis", plan: "Pro", monthly: 4500, owner: "João Pedro", status: "risco", lastContact: "há 2 semanas" },
  { id: "10", name: "Beatriz Santos", email: "beatriz@santosarq.com.br", company: "Santos Arquitetura", plan: "Enterprise", monthly: 12000, owner: "Marina Souza", status: "vip", lastContact: "há 3 semanas" },
];

export function getCliente(id: string) {
  return clientes.find((c) => c.id === id);
}

export function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export const statusLabel: Record<ClienteStatus, string> = {
  ativo: "Ativo",
  vip: "VIP",
  risco: "Em risco",
  inativo: "Inativo",
};

export const statusClasses: Record<ClienteStatus, string> = {
  ativo: "bg-success/10 text-success",
  vip: "bg-primary/10 text-primary",
  risco: "bg-amber-500/10 text-amber-600",
  inativo: "bg-muted text-muted-foreground",
};

export const fmtBRL = (n: number) =>
  `R$ ${n.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`;
