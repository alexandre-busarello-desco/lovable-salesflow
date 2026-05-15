import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Search, Pencil, UserPlus, Smile, Paperclip, Mic, Send, Phone, Video,
  CalendarPlus, MoreVertical, PanelRightClose, PanelRightOpen, Check, CheckCheck,
  Play, FileText, ChevronDown, ChevronUp, Edit3, X, Plus, Mail, Linkedin,
  Building2, Briefcase, MapPin, ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  contacts as initialContacts,
  conversationsByContact,
  quickReplies,
  interactionHistory,
  type Contact,
  type Message,
} from "@/components/followup/data";

export const Route = createFileRoute("/followup")({
  head: () => ({
    meta: [
      { title: "Follow up — SalesFlow" },
      { name: "description", content: "Converse com seus leads e clientes em tempo real." },
    ],
  }),
  component: FollowUpPage,
});

const filterTabs = ["Todas", "Não lidas", "Leads", "Clientes", "Arquivadas"] as const;
type Tab = (typeof filterTabs)[number];

const PANEL_KEY = "salesflow:followup-info-collapsed";

function FollowUpPage() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [activeId, setActiveId] = useState<string>("juliana");
  const [tab, setTab] = useState<Tab>("Todas");
  const [search, setSearch] = useState("");
  const [infoCollapsed, setInfoCollapsed] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("Online");
  const [statusOpen, setStatusOpen] = useState(false);
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");

  useEffect(() => {
    try {
      setInfoCollapsed(localStorage.getItem(PANEL_KEY) === "1");
    } catch {}
  }, []);
  const toggleInfo = () => {
    setInfoCollapsed((c) => {
      const n = !c;
      try { localStorage.setItem(PANEL_KEY, n ? "1" : "0"); } catch {}
      return n;
    });
  };

  const active = contacts.find((c) => c.id === activeId)!;

  const [messagesByContact, setMessagesByContact] = useState(conversationsByContact);
  const messages: Message[] = messagesByContact[activeId] ?? [
    { id: "empty", type: "system", direction: "system", text: "Inicie a conversa", date: "Hoje" },
  ];

  const filtered = useMemo(() => {
    let list = contacts;
    if (tab === "Não lidas") list = list.filter((c) => c.unread);
    if (tab === "Leads") list = list.filter((c) => c.stage !== "Cliente");
    if (tab === "Clientes") list = list.filter((c) => c.stage === "Cliente");
    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(s) || c.company.toLowerCase().includes(s));
    }
    return [...list].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  }, [contacts, tab, search]);

  const unreadCount = contacts.reduce((acc, c) => acc + (c.unread ?? 0), 0);

  const scrollerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight });
  }, [activeId, messages.length]);

  const sendMessage = () => {
    if (!draft.trim()) return;
    const newMsg: Message = {
      id: String(Date.now()),
      type: "text",
      direction: "out",
      text: draft.trim(),
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
    };
    setMessagesByContact((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] ?? []), newMsg],
    }));
    setContacts((prev) =>
      prev.map((c) => (c.id === activeId ? { ...c, lastMessage: draft.trim(), timestamp: "agora" } : c)),
    );
    setDraft("");
  };

  const handleSelect = (id: string) => {
    setActiveId(id);
    setMobileView("chat");
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const updateContact = (patch: Partial<Contact>) => {
    setContacts((prev) => prev.map((c) => (c.id === activeId ? { ...c, ...patch } : c)));
  };

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-4rem)]">
      {/* TOP BAR */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Follow up</h1>
          <p className="text-sm text-muted-foreground">Converse com seus leads e clientes em tempo real</p>
        </div>
        <div className="flex items-center gap-3 relative">
          <button
            onClick={() => setStatusOpen((o) => !o)}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-sm shadow-card hover:bg-muted/50 transition-colors"
          >
            <span className={cn("h-2 w-2 rounded-full", status === "Online" ? "bg-emerald-500" : status === "Ausente" ? "bg-amber-500" : status === "Ocupado" ? "bg-red-500" : "bg-gray-400")} />
            <span className="font-medium">{status}</span>
            <span className="text-muted-foreground">·</span>
            <span>Ana Silva</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
          {statusOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 rounded-lg border border-border bg-popover shadow-lg z-30">
              {["Online", "Ausente", "Ocupado", "Invisível"].map((s) => (
                <button
                  key={s}
                  onClick={() => { setStatus(s); setStatusOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-muted text-left"
                >
                  <span className={cn("h-2 w-2 rounded-full", s === "Online" ? "bg-emerald-500" : s === "Ausente" ? "bg-amber-500" : s === "Ocupado" ? "bg-red-500" : "bg-gray-400")} />
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* THREE PANELS */}
      <div className="flex flex-1 min-h-0 overflow-hidden rounded-xl border border-border bg-card shadow-card">
        {/* LEFT */}
        <aside
          className={cn(
            "flex w-full flex-col border-r border-border bg-card lg:w-[320px]",
            mobileView === "chat" ? "hidden lg:flex" : "flex",
          )}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar conversa..."
                className="pl-9 h-9 bg-muted/50 border-0"
              />
            </div>
            <Button size="icon" variant="ghost" className="h-9 w-9"><Pencil className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-9 w-9"><UserPlus className="h-4 w-4" /></Button>
          </div>
          <div className="flex items-center gap-1 px-2 py-2 border-b border-border overflow-x-auto">
            {filterTabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors relative",
                  tab === t ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t}
                {t === "Não lidas" && unreadCount > 0 && (
                  <span className="rounded-full bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 font-semibold">{unreadCount}</span>
                )}
                {tab === t && <span className="absolute -bottom-2 left-2 right-2 h-0.5 bg-primary rounded-full" />}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => handleSelect(c.id)}
                className={cn(
                  "w-full flex items-start gap-3 px-3 py-3 border-b border-border/40 text-left transition-colors relative",
                  c.id === activeId ? "bg-[#F4F3FF]" : "hover:bg-muted/40",
                )}
              >
                {c.id === activeId && <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}
                <div className="relative shrink-0">
                  <div className={cn("h-12 w-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm", c.gradient)}>
                    {c.initials}
                  </div>
                  {c.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-card" />}
                  <span className="absolute -bottom-0.5 -left-0.5 text-[10px]">🇧🇷</span>
                  <span className={cn("absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full ring-2 ring-card flex items-center justify-center text-[8px]", c.channel === "whatsapp" ? "bg-emerald-500 text-white" : "bg-blue-500 text-white")}>
                    {c.channel === "whatsapp" ? "W" : "@"}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 min-w-0">
                      {c.pinned && <span className="text-muted-foreground text-[10px]">📌</span>}
                      <span className="font-semibold text-sm text-foreground truncate">{c.name}</span>
                    </div>
                    <span className={cn("text-[11px] shrink-0", c.unread ? "text-primary font-semibold" : "text-muted-foreground")}>{c.timestamp}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-xs text-muted-foreground truncate">{c.lastMessage}</p>
                    {c.unread ? (
                      <span className="rounded-full bg-primary text-primary-foreground text-[10px] min-w-[18px] h-[18px] px-1 flex items-center justify-center font-semibold shrink-0">{c.unread}</span>
                    ) : null}
                  </div>
                  {c.tag && (
                    <span className={cn("inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-medium", c.tag.color)}>
                      {c.tag.label}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* CENTER */}
        <section
          className={cn(
            "flex flex-1 flex-col min-w-0 bg-[#F0F2F5]",
            mobileView === "list" ? "hidden lg:flex" : "flex",
          )}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileView("list")}
                aria-label="Voltar"
                className="-ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted lg:hidden"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className={cn("h-10 w-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm shrink-0", active.gradient)}>
                {active.initials}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{active.name}</div>
                <div className="text-xs text-muted-foreground">
                  {active.online ? <span className="text-emerald-600">online</span> : "visto por último há 5min"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {[Search, Phone, Video, CalendarPlus, MoreVertical].map((Icon, i) => (
                <Button key={i} size="icon" variant="ghost" className="h-9 w-9 rounded-full text-muted-foreground hover:text-foreground">
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
              <Button size="icon" variant="ghost" onClick={toggleInfo} className="h-9 w-9 rounded-full text-muted-foreground hover:text-foreground">
                {infoCollapsed ? <PanelRightOpen className="h-4 w-4" /> : <PanelRightClose className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Quick replies overlay or messages */}
          {showQuickReplies ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <div className="mb-3">
                <Input placeholder="Buscar resposta rápida..." className="bg-card" />
              </div>
              {quickReplies.map((q) => (
                <button
                  key={q.shortcut}
                  onClick={() => { setDraft(q.text); setShowQuickReplies(false); }}
                  className="w-full text-left rounded-xl border border-border bg-card p-3 hover:border-primary transition-colors"
                >
                  <div className="text-sm font-semibold text-primary">{q.shortcut}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{q.text}</div>
                </button>
              ))}
            </div>
          ) : (
            <div ref={scrollerRef} className="flex-1 overflow-y-auto p-4 space-y-2"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0)", backgroundSize: "20px 20px" }}>
              {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
            </div>
          )}

          {/* Input bar */}
          <div className="bg-card border-t border-border">
            <div className="flex items-center gap-1 px-3 pt-2">
              <button
                onClick={() => setShowQuickReplies((s) => !s)}
                className={cn(
                  "px-3 py-1 text-xs rounded-md transition-colors",
                  showQuickReplies ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
                )}
              >
                Respostas rápidas
              </button>
            </div>
            <div className="flex items-end gap-2 px-3 py-3">
              <Button size="icon" variant="ghost" className="h-10 w-10 rounded-full text-muted-foreground"><Smile className="h-5 w-5" /></Button>
              <Button size="icon" variant="ghost" className="h-10 w-10 rounded-full text-muted-foreground"><Paperclip className="h-5 w-5" /></Button>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                rows={1}
                placeholder="Digite uma mensagem"
                className="flex-1 resize-none rounded-xl border border-input bg-muted/40 px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring max-h-32"
              />
              {draft.trim() ? (
                <Button size="icon" onClick={sendMessage} className="h-10 w-10 rounded-full"><Send className="h-4 w-4" /></Button>
              ) : (
                <Button size="icon" variant="ghost" className="h-10 w-10 rounded-full text-muted-foreground"><Mic className="h-5 w-5" /></Button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT (apenas em desktop) */}
        <div className="hidden lg:contents">
          {!infoCollapsed ? (
            <InfoPanel contact={active} onClose={toggleInfo} onUpdate={updateContact} />
          ) : (
            <button
              onClick={toggleInfo}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 h-10 w-8 rounded-l-lg bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted"
              title="Mostrar informações"
            >
              <PanelRightOpen className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message: m }: { message: Message }) {
  if (m.direction === "system") {
    return (
      <div className="flex justify-center my-3">
        <span className="text-[11px] text-muted-foreground bg-card border border-border rounded-full px-3 py-1 italic">
          {m.text}
        </span>
      </div>
    );
  }
  const isOut = m.direction === "out";
  return (
    <div className={cn("flex", isOut ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[70%] rounded-xl px-3 py-2 shadow-sm relative",
          isOut ? "bg-[#E8E6FF] rounded-tr-sm" : "bg-white rounded-tl-sm",
        )}
      >
        {m.type === "text" && <p className="text-sm text-foreground whitespace-pre-wrap break-words pr-12">{m.text}</p>}
        {m.type === "audio" && (
          <div className="flex items-center gap-2 pr-12 min-w-[200px]">
            <button className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center"><Play className="h-3 w-3 fill-current" /></button>
            <div className="flex items-end gap-0.5 h-6 flex-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="w-0.5 bg-primary/40 rounded-full" style={{ height: `${20 + ((i * 13) % 80)}%` }} />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">{m.audioDuration}</span>
          </div>
        )}
        {m.type === "file" && (
          <div className="flex items-center gap-2 pr-12 min-w-[220px]">
            <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><FileText className="h-5 w-5" /></div>
            <div className="min-w-0">
              <div className="text-xs font-medium truncate">{m.fileName}</div>
              <div className="text-[10px] text-muted-foreground">{m.fileSize}</div>
            </div>
          </div>
        )}
        <div className="absolute bottom-1 right-2 flex items-center gap-1">
          <span className="text-[10px] text-muted-foreground">{m.time}</span>
          {isOut && (m.status === "read" ? <CheckCheck className="h-3 w-3 text-blue-500" /> : m.status === "delivered" ? <CheckCheck className="h-3 w-3 text-muted-foreground" /> : <Check className="h-3 w-3 text-muted-foreground" />)}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground">
        {title}
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

function EditableField({ label, value, icon: Icon, onSave }: { label?: string; value: string; icon?: React.ComponentType<{ className?: string }>; onSave: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);
  const [saved, setSaved] = useState(false);
  useEffect(() => setVal(value), [value]);
  const commit = () => {
    setEditing(false);
    if (val !== value) {
      onSave(val);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }
  };
  return (
    <div className="flex items-center gap-2 py-1.5 group">
      {Icon && <Icon className="h-4 w-4 text-muted-foreground shrink-0" />}
      <div className="flex-1 min-w-0">
        {label && <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</div>}
        {editing ? (
          <input
            autoFocus
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
            className="w-full text-sm bg-transparent border-b border-primary outline-none"
          />
        ) : (
          <div className="text-sm text-foreground truncate">{val || <span className="text-muted-foreground">—</span>}</div>
        )}
      </div>
      {saved ? <span className="text-[10px] text-emerald-600">Salvo</span> : (
        <button onClick={() => setEditing(true)} className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground"><Edit3 className="h-3 w-3" /></button>
      )}
    </div>
  );
}

function InfoPanel({ contact, onClose, onUpdate }: { contact: Contact; onClose: () => void; onUpdate: (p: Partial<Contact>) => void }) {
  const tempColor = contact.temperature === "quente" ? "bg-red-100 text-red-700" : contact.temperature === "morno" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700";
  const tempDot = contact.temperature === "quente" ? "🔴" : contact.temperature === "morno" ? "🟡" : "🔵";

  return (
    <aside className="flex w-[360px] flex-col border-l border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Informações do Contato</span>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" className="h-7 w-7"><Edit3 className="h-3.5 w-3.5" /></Button>
          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={onClose}><X className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center px-4 py-6 border-b border-border">
          <div className={cn("h-20 w-20 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-2xl", contact.gradient)}>
            {contact.initials}
          </div>
          <div className="mt-3 font-bold text-lg text-foreground text-center">{contact.name}</div>
          <div className="text-sm text-muted-foreground">{contact.company}</div>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary">{contact.stage}</span>
            <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1", tempColor)}>
              <span>{tempDot}</span>
              {contact.temperature === "quente" ? "Quente" : contact.temperature === "morno" ? "Morno" : "Frio"}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4">
            {[Phone, Mail, CalendarPlus, ArrowLeft].map((Icon, i) => (
              <Button key={i} size="icon" variant="outline" className="h-9 w-9 rounded-full">
                <Icon className="h-4 w-4" />
              </Button>
            ))}
          </div>
        </div>

        <Section title="Informações de Contato">
          <EditableField icon={Mail} value={contact.email} onSave={(v) => onUpdate({ email: v })} />
          <EditableField icon={Phone} value={contact.phone} onSave={(v) => onUpdate({ phone: v })} />
          <EditableField icon={Linkedin} value={contact.linkedin ?? ""} onSave={(v) => onUpdate({ linkedin: v })} />
          <EditableField icon={Building2} value={contact.company} onSave={(v) => onUpdate({ company: v })} />
          <EditableField icon={Briefcase} value={contact.role} onSave={(v) => onUpdate({ role: v })} />
          <EditableField icon={MapPin} value={contact.location} onSave={(v) => onUpdate({ location: v })} />
        </Section>

        <Section title="Detalhes do Lead" defaultOpen={false}>
          <EditableField label="Origem" value={contact.origin} onSave={(v) => onUpdate({ origin: v })} />
          <EditableField label="Vendedor Responsável" value={contact.owner} onSave={(v) => onUpdate({ owner: v })} />
          <EditableField label="Valor Estimado" value={contact.estimatedValue} onSave={(v) => onUpdate({ estimatedValue: v })} />
          <EditableField label="Status" value={contact.status} onSave={(v) => onUpdate({ status: v })} />
          <div className="mt-3">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5">Temperatura</div>
            <div className="flex gap-1">
              {(["quente", "morno", "frio"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => onUpdate({ temperature: t })}
                  className={cn(
                    "flex-1 px-2 py-1.5 text-xs rounded-md border transition-colors",
                    contact.temperature === t ? "border-primary bg-primary/10 text-primary font-medium" : "border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  {t === "quente" ? "🔴 Quente" : t === "morno" ? "🟡 Morno" : "🔵 Frio"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5">Tags</div>
            <div className="flex flex-wrap gap-1">
              {contact.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded-full bg-muted text-xs flex items-center gap-1">
                  {t}<X className="h-3 w-3 cursor-pointer text-muted-foreground" onClick={() => onUpdate({ tags: contact.tags.filter((x) => x !== t) })} />
                </span>
              ))}
              <button className="text-xs text-primary hover:underline">+ Adicionar tag</button>
            </div>
          </div>
        </Section>

        <Section title="Observações" defaultOpen={false}>
          <NotesField value={contact.notes} onSave={(v) => onUpdate({ notes: v })} />
        </Section>

        <Section title="Histórico de Interação" defaultOpen={false}>
          <div className="space-y-2">
            {interactionHistory.map((h, i) => (
              <div key={i} className="flex items-start gap-2 text-xs">
                <span>{h.icon}</span>
                <div className="flex-1">
                  <div className="text-foreground">{h.text}</div>
                  <div className="text-muted-foreground">{h.who} · {h.when}</div>
                </div>
              </div>
            ))}
            <button className="text-xs text-primary hover:underline mt-2">Ver histórico completo</button>
          </div>
        </Section>

        <Section title="Adicionar Atividade" defaultOpen={false}>
          <div className="space-y-2">
            <select className="w-full text-sm border border-input rounded-md px-2 py-1.5 bg-background">
              <option>Ligação</option><option>E-mail</option><option>Reunião</option><option>Proposta</option><option>Nota</option>
            </select>
            <Input placeholder="Descrição..." className="text-sm" />
            <Button size="sm" className="w-full"><Plus className="h-3 w-3 mr-1" />Adicionar</Button>
          </div>
        </Section>

        <Section title="Tickets Associados" defaultOpen={false}>
          <div className="rounded-lg border border-border p-3">
            <div className="text-sm font-medium">Plano Pro</div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-muted-foreground">{contact.estimatedValue}</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />{contact.stage}
              </span>
            </div>
          </div>
        </Section>

        <Section title="Variáveis e Metadata" defaultOpen={false}>
          <dl className="text-xs space-y-1.5 text-muted-foreground">
            <Row k="Última sessão" v="14/05/2026 15:09" />
            <Row k="Em atendimento com" v={contact.owner} />
            <Row k="Fila de atendimento" v="[B2B] Comunica" />
            <Row k="Tempo desde atribuição" v="11:01" />
            <Row k="Última mensagem" v="00:43" />
            <Row k="Sessão atual" v="Iniciada hoje 12:15 · 21:14" />
            <Row k="Canal" v={`${contact.channel === "whatsapp" ? "WhatsApp" : "E-mail"} 🇧🇷`} />
          </dl>
        </Section>
      </div>
    </aside>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="shrink-0">{k}:</dt>
      <dd className="text-foreground text-right">{v}</dd>
    </div>
  );
}

function NotesField({ value, onSave }: { value: string; onSave: (v: string) => void }) {
  const [val, setVal] = useState(value);
  const [saved, setSaved] = useState(false);
  useEffect(() => setVal(value), [value]);
  return (
    <div>
      <textarea
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onBlur={() => { if (val !== value) { onSave(val); setSaved(true); setTimeout(() => setSaved(false), 1500); } }}
        rows={3}
        placeholder="Adicionar uma observação..."
        className="w-full text-sm rounded-md border border-input bg-background p-2 resize-none focus:outline-none focus:ring-1 focus:ring-ring"
      />
      <div className="flex items-center justify-between mt-1">
        <Button size="sm" variant="ghost" className="text-primary text-xs h-7">Salvar observação</Button>
        {saved && <span className="text-[10px] text-emerald-600">Salvo automaticamente</span>}
      </div>
    </div>
  );
}
