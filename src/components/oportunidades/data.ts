export type Category =
  | "Aquecimento"
  | "Follow-up"
  | "Reengajamento"
  | "Negociação"
  | "Proposta"
  | "Pós-venda"
  | "Datas especiais";

export type Channel = "WhatsApp" | "E-mail" | "SMS";

export interface Template {
  id: string;
  name: string;
  category: Category;
  channels: Channel[];
  message: string;
  variables: string[];
  uses: number;
  responseRate: number;
}

export const categoryColors: Record<Category, string> = {
  Aquecimento: "bg-orange-100 text-orange-700",
  "Follow-up": "bg-blue-100 text-blue-700",
  Reengajamento: "bg-purple-100 text-purple-700",
  Negociação: "bg-amber-100 text-amber-700",
  Proposta: "bg-indigo-100 text-indigo-700",
  "Pós-venda": "bg-emerald-100 text-emerald-700",
  "Datas especiais": "bg-pink-100 text-pink-700",
};

export const templates: Template[] = [
  {
    id: "1",
    name: "Primeiro contato — Saudação",
    category: "Aquecimento",
    channels: ["WhatsApp", "E-mail"],
    message:
      "Olá {nome}! Tudo bem? Sou {vendedor} da SalesFlow. Vi que {empresa} atua no setor de {setor} e gostaria de entender melhor seus desafios. Tem 15 minutos para uma conversa rápida esta semana?",
    variables: ["{nome}", "{vendedor}", "{empresa}", "{setor}"],
    uses: 87,
    responseRate: 45,
  },
  {
    id: "2",
    name: "Follow-up sem resposta — 3 dias",
    category: "Follow-up",
    channels: ["WhatsApp"],
    message:
      "Oi {nome}, tudo bem? Vi que ainda não conseguimos conversar sobre {assunto}. Quer que eu te chame em outro horário? Estou à disposição 👋",
    variables: ["{nome}", "{assunto}"],
    uses: 124,
    responseRate: 38,
  },
  {
    id: "3",
    name: "Reengajamento — Lead frio",
    category: "Reengajamento",
    channels: ["E-mail"],
    message:
      "Olá {nome}, faz um tempo que não conversamos. Sei que {empresa} estava avaliando {solucao} — ainda faz sentido para o momento atual? Posso compartilhar novidades que podem te interessar.",
    variables: ["{nome}", "{empresa}", "{solucao}"],
    uses: 56,
    responseRate: 22,
  },
  {
    id: "4",
    name: "Pós-proposta — Lembrete",
    category: "Follow-up",
    channels: ["WhatsApp"],
    message:
      "Oi {nome}! Passando para saber se conseguiu analisar a proposta que enviei {dias_envio} dias atrás. Tem alguma dúvida que eu possa esclarecer?",
    variables: ["{nome}", "{dias_envio}"],
    uses: 92,
    responseRate: 51,
  },
  {
    id: "5",
    name: "Quebra-objeção — Preço",
    category: "Negociação",
    channels: ["WhatsApp"],
    message:
      "{nome}, entendo a questão do investimento. Posso te mostrar 3 clientes do seu segmento que tiveram ROI em menos de 90 dias com a gente?",
    variables: ["{nome}"],
    uses: 41,
    responseRate: 47,
  },
  {
    id: "6",
    name: "Urgência — Fim de mês",
    category: "Negociação",
    channels: ["WhatsApp", "E-mail"],
    message:
      "{nome}, abrimos uma condição especial até o final do mês para fechamentos: {desconto}% adicional. Vale conversarmos hoje?",
    variables: ["{nome}", "{desconto}"],
    uses: 38,
    responseRate: 62,
  },
  {
    id: "7",
    name: "Aniversário do contato",
    category: "Datas especiais",
    channels: ["WhatsApp"],
    message:
      "Parabéns, {nome}! 🎉 Tudo de bom para você e {empresa} neste novo ciclo. Sucesso sempre!",
    variables: ["{nome}", "{empresa}"],
    uses: 23,
    responseRate: 78,
  },
  {
    id: "8",
    name: "Aniversário de cliente — 1 ano",
    category: "Pós-venda",
    channels: ["E-mail"],
    message:
      "{nome}, hoje completa 1 ano que {empresa} confia na SalesFlow! 🥳 Obrigado pela parceria — temos uma surpresa para você.",
    variables: ["{nome}", "{empresa}"],
    uses: 12,
    responseRate: 84,
  },
];

export type ScheduleStatus = "Agendada" | "Enviada" | "Respondida" | "Falhou" | "Cancelada";

export interface Schedule {
  id: string;
  status: ScheduleStatus;
  recipient: string;
  company: string;
  template: string;
  channel: Channel;
  when: string;
  createdBy: string;
  note?: string;
}

export const statusColors: Record<ScheduleStatus, string> = {
  Agendada: "bg-amber-100 text-amber-700 border-amber-200",
  Enviada: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Respondida: "bg-blue-100 text-blue-700 border-blue-200",
  Falhou: "bg-red-100 text-red-700 border-red-200",
  Cancelada: "bg-gray-100 text-gray-600 border-gray-200",
};

export const schedules: Schedule[] = [
  { id: "1", status: "Agendada", recipient: "Juliana Pires", company: "Boreal Foods", template: "Follow-up sem resposta — 3 dias", channel: "WhatsApp", when: "amanhã 09:00", createdBy: "Ana Costa" },
  { id: "2", status: "Agendada", recipient: "Patrícia Souza", company: "Vortex Logística", template: "Pós-proposta — Lembrete", channel: "WhatsApp", when: "em 2 dias", createdBy: "Bruno Lima" },
  { id: "3", status: "Enviada", recipient: "Camila Rocha", company: "Skyline Ventures", template: "Reengajamento — Lead frio", channel: "E-mail", when: "há 1h", createdBy: "Carla Mendes" },
  { id: "4", status: "Respondida", recipient: "Ricardo Almeida", company: "Tech Solutions", template: "Urgência — Fim de mês", channel: "WhatsApp", when: "ontem", createdBy: "Ana Silva" },
  { id: "5", status: "Agendada", recipient: "Eduardo Martins", company: "Helix Pharma", template: "Quebra-objeção — Preço", channel: "WhatsApp", when: "em 3 dias", createdBy: "Carla Mendes" },
  { id: "6", status: "Enviada", recipient: "Marina Costa", company: "Inova Digital", template: "Aniversário do contato", channel: "WhatsApp", when: "há 4h", createdBy: "Ana Silva" },
  { id: "7", status: "Falhou", recipient: "Fernanda Dias", company: "Atlas Mobilidade", template: "Primeiro contato — Saudação", channel: "E-mail", when: "há 2h", createdBy: "Bruno Lima", note: "e-mail inválido" },
  { id: "8", status: "Cancelada", recipient: "Gustavo Lima", company: "Lima Imóveis", template: "Follow-up sem resposta — 3 dias", channel: "WhatsApp", when: "cancelada ontem", createdBy: "Ana Costa" },
  { id: "9", status: "Agendada", recipient: "Felipe Ribeiro", company: "Quanta Energia", template: "Pós-proposta — Lembrete", channel: "WhatsApp", when: "em 5 dias", createdBy: "Ana Costa" },
  { id: "10", status: "Respondida", recipient: "Bruno Ferreira", company: "Ferreira Consultoria", template: "Follow-up sem resposta — 3 dias", channel: "WhatsApp", when: "há 2 dias", createdBy: "João Pedro" },
];

export interface Automation {
  id: string;
  name: string;
  active: boolean;
  trigger: string;
  action: string;
  filters: string[];
  stats: string;
}

export const automations: Automation[] = [
  { id: "1", name: "Reengajamento de leads frios", active: true, trigger: "7 dias sem resposta + stage = Novos Contatos", action: "Enviar 'Reengajamento — Lead frio' via E-mail", filters: ["stage: Novos Contatos", "temperatura: frio"], stats: "Executada 64 vezes este mês • 14 respostas (22%)" },
  { id: "2", name: "Lembrete pós-proposta", active: true, trigger: "3 dias após envio de proposta", action: "Enviar 'Pós-proposta — Lembrete' via WhatsApp", filters: ["stage: Proposta"], stats: "Executada 41 vezes este mês • 21 respostas (51%)" },
  { id: "3", name: "Follow-up rápido", active: true, trigger: "2 dias sem resposta + stage = Avaliação", action: "Enviar 'Follow-up sem resposta — 3 dias' via WhatsApp", filters: ["stage: Avaliação", "temperatura: morno/quente"], stats: "Executada 87 vezes este mês • 38 respostas (44%)" },
  { id: "4", name: "Aniversário automático", active: true, trigger: "Data de aniversário do contato", action: "Enviar 'Aniversário do contato' via WhatsApp", filters: ["todos os contatos"], stats: "Executada 12 vezes este mês • 9 respostas (75%)" },
  { id: "5", name: "Urgência fim de mês", active: false, trigger: "Dia 25 do mês + stage = Negociação", action: "Enviar 'Urgência — Fim de mês' via WhatsApp + E-mail", filters: ["stage: Negociação"], stats: "Inativa" },
  { id: "6", name: "Pós-fechamento", active: true, trigger: "Deal marcado como Ganho", action: "Enviar template de boas-vindas via E-mail", filters: ["deal: Ganho"], stats: "Executada 8 vezes este mês" },
];

export type Temperature = "Quente" | "Morno" | "Frio";

export interface Suggestion {
  id: string;
  lead: string;
  company: string;
  stage: string;
  temperature: Temperature;
  context: string;
  message: string;
  strategies: string[];
  reasoning: string;
}

export const tempColors: Record<Temperature, string> = {
  Quente: "bg-red-100 text-red-700",
  Morno: "bg-amber-100 text-amber-700",
  Frio: "bg-blue-100 text-blue-700",
};

export const suggestions: Suggestion[] = [
  {
    id: "1",
    lead: "Juliana Pires",
    company: "Boreal Foods",
    stage: "Avaliação",
    temperature: "Morno",
    context: "5 dias sem resposta • Demonstrou interesse no plano Pro • Mencionou que decisão depende do CFO",
    message:
      "Oi Juliana! Tudo bem? Lembrei aqui da nossa última conversa sobre o plano Pro para a Boreal Foods. Sei que a decisão envolve seu CFO — posso preparar um material rápido focado no ROI para te ajudar nessa apresentação interna? Levaria 2 min para revisarmos juntas. 🙂",
    strategies: ["Reciprocidade", "Facilitar decisão", "Tom consultivo"],
    reasoning: "Lead morno com sinal claro de interesse mas bloqueio interno. Estratégia foca em remover atrito oferecendo material pronto para o decisor real.",
  },
  {
    id: "2",
    lead: "Eduardo Martins",
    company: "Helix Pharma",
    stage: "Proposta",
    temperature: "Quente",
    context: "Recebeu proposta há 8 dias • Abriu o e-mail 4 vezes • Ainda não respondeu",
    message:
      "Eduardo, vi que você abriu nossa proposta algumas vezes — isso geralmente significa que tem detalhes que vale a pena conversarmos. Posso te ligar 10 minutos hoje à tarde para tirar qualquer dúvida que esteja te impedindo de seguir adiante?",
    strategies: ["Sinais de engajamento", "Quebra de inércia", "Call-to-action direto"],
    reasoning: "Múltiplas aberturas indicam alta intenção mas dúvidas não verbalizadas. CTA direto e curto reduz barreira de resposta.",
  },
  {
    id: "3",
    lead: "Patrícia Souza",
    company: "Vortex Logística",
    stage: "Avaliação",
    temperature: "Morno",
    context: "Cliente do setor de logística • Reunião agendada para semana passada não aconteceu • Setor sensível a custos operacionais",
    message:
      "Patrícia, sentimos sua falta na reunião da semana passada — imagino que apareceu algo urgente. Para não te tomar mais tempo, mandei aqui um vídeo de 3 minutos mostrando como ajudamos 2 empresas de logística a reduzir 22% do tempo de fechamento de vendas. Topa dar uma olhada?",
    strategies: ["Empatia", "Prova social setorial", "Conteúdo de baixo atrito"],
    reasoning: "Reunião perdida geralmente indica sobrecarga, não desinteresse. Prova social do mesmo setor + formato assíncrono respeita o tempo dela.",
  },
];

export interface HistoryEntry {
  id: string;
  recipient: string;
  outcome: "Enviada" | "Agendada" | "Descartada";
  date: string;
}

export const history: HistoryEntry[] = [
  { id: "1", recipient: "Camila Rocha (Skyline Ventures)", outcome: "Enviada", date: "há 2h" },
  { id: "2", recipient: "Ricardo Almeida (Tech Solutions)", outcome: "Agendada", date: "ontem" },
  { id: "3", recipient: "Felipe Ribeiro (Quanta Energia)", outcome: "Enviada", date: "há 2 dias" },
  { id: "4", recipient: "Marina Costa (Inova Digital)", outcome: "Descartada", date: "há 3 dias" },
  { id: "5", recipient: "Gustavo Lima (Lima Imóveis)", outcome: "Enviada", date: "há 5 dias" },
];
