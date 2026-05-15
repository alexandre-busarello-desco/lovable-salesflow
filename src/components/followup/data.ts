export type Channel = "whatsapp" | "email";
export type Temperature = "quente" | "morno" | "frio";

export interface Contact {
  id: string;
  name: string;
  company: string;
  initials: string;
  gradient: string;
  online: boolean;
  channel: Channel;
  pinned?: boolean;
  unread?: number;
  lastMessage: string;
  timestamp: string;
  tag?: { label: string; color: string };
  email: string;
  phone: string;
  linkedin?: string;
  role: string;
  location: string;
  origin: string;
  owner: string;
  estimatedValue: string;
  status: string;
  temperature: Temperature;
  tags: string[];
  notes: string;
  stage: string;
}

export type MessageType =
  | "text"
  | "audio"
  | "file"
  | "image"
  | "system"
  | "emoji";

export interface Message {
  id: string;
  type: MessageType;
  direction: "in" | "out" | "system";
  text?: string;
  time?: string;
  date?: string;
  status?: "sent" | "delivered" | "read";
  fileName?: string;
  fileSize?: string;
  audioDuration?: string;
}

export const contacts: Contact[] = [
  {
    id: "ricardo",
    name: "Ricardo Almeida",
    company: "Tech Solutions Ltda",
    initials: "RA",
    gradient: "from-blue-500 to-indigo-600",
    online: true,
    channel: "whatsapp",
    pinned: true,
    lastMessage: "Perfeito, fechamos então!",
    timestamp: "12:24",
    tag: { label: "Cliente VIP", color: "bg-purple-100 text-purple-700" },
    email: "ricardo@techsolutions.com.br",
    phone: "+55 11 98888-1234",
    linkedin: "in/ricardoalmeida",
    role: "CTO",
    location: "São Paulo, SP",
    origin: "Indicação",
    owner: "Ana Silva",
    estimatedValue: "R$ 45.000",
    status: "Fechado",
    temperature: "quente",
    tags: ["Enterprise", "VIP"],
    notes: "Cliente recorrente, fecha rápido.",
    stage: "Cliente",
  },
  {
    id: "juliana",
    name: "Juliana Pires",
    company: "Boreal Foods",
    initials: "JP",
    gradient: "from-pink-500 to-rose-600",
    online: true,
    channel: "whatsapp",
    unread: 2,
    lastMessage: "Acabei de conseguir entrar no portal",
    timestamp: "12:23",
    tag: { label: "Lead quente", color: "bg-red-100 text-red-700" },
    email: "juliana@boreal.com",
    phone: "+55 47 95555-9090",
    linkedin: "in/julianapires",
    role: "Diretora Comercial",
    location: "Florianópolis, SC",
    origin: "Prospecção ativa",
    owner: "Ana Costa",
    estimatedValue: "R$ 9.500",
    status: "Novo",
    temperature: "quente",
    tags: ["Enterprise", "Prioridade alta", "Follow-up semanal"],
    notes: "Decisora, demonstrou interesse no plano Pro.",
    stage: "Novos Contatos",
  },
  {
    id: "marina",
    name: "Marina Costa",
    company: "Inova Digital",
    initials: "MC",
    gradient: "from-emerald-500 to-teal-600",
    online: false,
    channel: "whatsapp",
    lastMessage: "Vou conferir e te retorno",
    timestamp: "11:45",
    tag: { label: "Cliente", color: "bg-blue-100 text-blue-700" },
    email: "marina@inovadigital.com",
    phone: "+55 21 97777-2233",
    role: "Head de Marketing",
    location: "Rio de Janeiro, RJ",
    origin: "Inbound",
    owner: "Bruno Lima",
    estimatedValue: "R$ 18.000",
    status: "Ativo",
    temperature: "morno",
    tags: ["Mid-market"],
    notes: "",
    stage: "Cliente",
  },
  {
    id: "patricia",
    name: "Patrícia Souza",
    company: "Vortex Logística",
    initials: "PS",
    gradient: "from-amber-500 to-orange-600",
    online: true,
    channel: "whatsapp",
    unread: 1,
    lastMessage: "Quando podemos agendar a demo?",
    timestamp: "10:30",
    email: "patricia@vortex.com.br",
    phone: "+55 31 96666-4455",
    role: "COO",
    location: "Belo Horizonte, MG",
    origin: "Outbound",
    owner: "Ana Costa",
    estimatedValue: "R$ 22.000",
    status: "Em negociação",
    temperature: "quente",
    tags: ["Logística"],
    notes: "",
    stage: "Negociação",
  },
  {
    id: "bruno",
    name: "Bruno Ferreira",
    company: "Ferreira Consultoria",
    initials: "BF",
    gradient: "from-yellow-500 to-orange-500",
    online: false,
    channel: "email",
    lastMessage: "Obrigado pela proposta",
    timestamp: "ontem",
    tag: { label: "Cliente", color: "bg-blue-100 text-blue-700" },
    email: "bruno@ferreira.com.br",
    phone: "+55 11 95555-7788",
    role: "Sócio",
    location: "São Paulo, SP",
    origin: "Indicação",
    owner: "Bruno Lima",
    estimatedValue: "R$ 12.000",
    status: "Ativo",
    temperature: "morno",
    tags: ["Consultoria"],
    notes: "",
    stage: "Cliente",
  },
  {
    id: "eduardo",
    name: "Eduardo Martins",
    company: "Helix Pharma",
    initials: "EM",
    gradient: "from-cyan-500 to-blue-600",
    online: false,
    channel: "whatsapp",
    lastMessage: "Vamos revisar os termos amanhã",
    timestamp: "ontem",
    tag: { label: "Lead morno", color: "bg-amber-100 text-amber-700" },
    email: "eduardo@helixpharma.com",
    phone: "+55 11 94444-2222",
    role: "Gerente",
    location: "Campinas, SP",
    origin: "Evento",
    owner: "Ana Silva",
    estimatedValue: "R$ 30.000",
    status: "Em negociação",
    temperature: "morno",
    tags: ["Pharma"],
    notes: "",
    stage: "Proposta",
  },
  {
    id: "camila",
    name: "Camila Rocha",
    company: "Skyline Ventures",
    initials: "CR",
    gradient: "from-purple-500 to-fuchsia-600",
    online: false,
    channel: "whatsapp",
    lastMessage: "🎤 Áudio 0:42",
    timestamp: "há 2d",
    email: "camila@skyline.vc",
    phone: "+55 11 93333-9999",
    role: "Partner",
    location: "São Paulo, SP",
    origin: "Networking",
    owner: "Ana Silva",
    estimatedValue: "R$ 50.000",
    status: "Qualificado",
    temperature: "morno",
    tags: ["VC"],
    notes: "",
    stage: "Qualificação",
  },
  {
    id: "felipe",
    name: "Felipe Ribeiro",
    company: "Quanta Energia",
    initials: "FR",
    gradient: "from-lime-500 to-green-600",
    online: false,
    channel: "email",
    lastMessage: "📎 contrato_v2.pdf",
    timestamp: "há 2d",
    email: "felipe@quanta.energy",
    phone: "+55 41 92222-1111",
    role: "Diretor",
    location: "Curitiba, PR",
    origin: "Outbound",
    owner: "Bruno Lima",
    estimatedValue: "R$ 80.000",
    status: "Em negociação",
    temperature: "quente",
    tags: ["Energia", "Enterprise"],
    notes: "",
    stage: "Negociação",
  },
  {
    id: "carla",
    name: "Carla Mendes",
    company: "CR Marketing",
    initials: "CM",
    gradient: "from-violet-500 to-purple-600",
    online: false,
    channel: "whatsapp",
    lastMessage: "Boa tarde! Tudo bem?",
    timestamp: "há 3d",
    tag: { label: "Lead novo", color: "bg-emerald-100 text-emerald-700" },
    email: "carla@crmkt.com",
    phone: "+55 11 91111-3333",
    role: "Founder",
    location: "São Paulo, SP",
    origin: "Inbound",
    owner: "Ana Costa",
    estimatedValue: "R$ 6.000",
    status: "Novo",
    temperature: "frio",
    tags: ["SMB"],
    notes: "",
    stage: "Novos Contatos",
  },
  {
    id: "gustavo",
    name: "Gustavo Lima",
    company: "Lima Imóveis",
    initials: "GL",
    gradient: "from-slate-500 to-zinc-600",
    online: false,
    channel: "whatsapp",
    lastMessage: "Sem resposta no momento",
    timestamp: "há 1sem",
    email: "gustavo@limaimoveis.com",
    phone: "+55 11 90000-5555",
    role: "Corretor",
    location: "São Paulo, SP",
    origin: "Inbound",
    owner: "Ana Silva",
    estimatedValue: "R$ 4.500",
    status: "Inativo",
    temperature: "frio",
    tags: [],
    notes: "",
    stage: "Perdido",
  },
];

export const conversationsByContact: Record<string, Message[]> = {
  juliana: [
    { id: "s1", type: "system", direction: "system", text: "Atendimento iniciado às 12:15", date: "Hoje" },
    { id: "1", type: "text", direction: "out", text: "Olá Juliana! Sou a Ana e vou seguir com seu atendimento. Como posso te ajudar?", time: "12:15", status: "read" },
    { id: "2", type: "text", direction: "in", text: "Olá Ana, boa tarde! Eu não estava conseguindo entrar ontem no meu acesso aos estudos, mas acabei de conseguir entrar.", time: "12:23" },
    { id: "3", type: "text", direction: "out", text: "Que ótimo! Posso te ajudar em algo mais?", time: "12:24", status: "read" },
    { id: "4", type: "audio", direction: "in", audioDuration: "0:18", time: "12:25" },
    { id: "5", type: "text", direction: "out", text: "Anotado! Vou te enviar o material que combinamos.", time: "12:26", status: "read" },
    { id: "6", type: "file", direction: "out", fileName: "proposta_comercial_v1.pdf", fileSize: "2.4 MB", time: "12:26", status: "read" },
    { id: "7", type: "text", direction: "in", text: "Perfeito, vou analisar e te retorno ainda hoje 👍", time: "12:27" },
  ],
  ricardo: [
    { id: "s1", type: "system", direction: "system", text: "Hoje", date: "Hoje" },
    { id: "1", type: "text", direction: "in", text: "Bom dia! Recebi o contrato.", time: "11:50" },
    { id: "2", type: "text", direction: "out", text: "Ótimo! Qualquer dúvida estou à disposição.", time: "12:10", status: "read" },
    { id: "3", type: "text", direction: "in", text: "Perfeito, fechamos então!", time: "12:24" },
  ],
};

export const quickReplies = [
  { shortcut: "/saudacao", text: "Olá! Tudo bem? Sou da SalesFlow e vim te ajudar." },
  { shortcut: "/proposta", text: "Segue em anexo nossa proposta comercial. Qualquer dúvida estou à disposição." },
  { shortcut: "/agendamento", text: "Posso agendar uma reunião com você esta semana? Qual horário funciona melhor?" },
  { shortcut: "/followup", text: "Oi! Passando para saber se conseguiu analisar o material que enviei." },
];

export const interactionHistory = [
  { icon: "📞", text: "Primeira ligação de descoberta", who: "Ana Costa", when: "há 1sem" },
  { icon: "📧", text: "E-mail com material institucional", who: "Ana Costa", when: "há 6d" },
  { icon: "🗓️", text: "Reunião de diagnóstico via Google Meet", who: "Bruno Lima", when: "há 3d" },
  { icon: "📄", text: "Proposta comercial v1 enviada", who: "Bruno Lima", when: "ontem" },
  { icon: "💬", text: "Conversa iniciada no WhatsApp", who: "Ana Costa", when: "hoje 12:15" },
];
