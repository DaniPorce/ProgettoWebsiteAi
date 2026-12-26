"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import { Bot, LoaderCircle, MessageCircle, Send, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const copy = {
  it: {
    open: "Apri l'assistente AI", title: "Assistente portfolio", welcome: "Ciao! Posso aiutarti a conoscere esperienze, formazione, competenze e progetti di Daniele.",
    placeholder: "Chiedimi qualcosa sul portfolio…", send: "Invia domanda", unavailable: "L'assistente AI non è ancora configurato. Puoi contattare Daniele via email.",
    error: "Non riesco a rispondere in questo momento. Riprova tra poco.", suggestions: ["Che esperienza ha con Python?", "Qual è il suo percorso di studi?", "Parlami del progetto AI"]
  },
  en: {
    open: "Open the AI assistant", title: "Portfolio assistant", welcome: "Hi! I can help you learn about Daniele's experience, education, skills, and projects.",
    placeholder: "Ask me about the portfolio…", send: "Send question", unavailable: "The AI assistant is not configured yet. You can contact Daniele by email.",
    error: "I can't answer right now. Please try again shortly.", suggestions: ["What Python experience does he have?", "What did he study?", "Tell me about the AI project"]
  },
  es: {
    open: "Abrir el asistente de IA", title: "Asistente del portfolio", welcome: "¡Hola! Puedo ayudarte a conocer la experiencia, formación, competencias y proyectos de Daniele.",
    placeholder: "Pregúntame sobre el portfolio…", send: "Enviar pregunta", unavailable: "El asistente de IA aún no está configurado. Puedes contactar con Daniele por correo.",
    error: "No puedo responder ahora. Inténtalo de nuevo en un momento.", suggestions: ["¿Qué experiencia tiene con Python?", "¿Qué estudios ha realizado?", "Cuéntame sobre el proyecto de IA"]
  }
} as const;

export default function ChatWidget() {
  const locale = useLocale() as keyof typeof copy;
  const text = copy[locale] ?? copy.it;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [isOpen, messages, isLoading, error]);

  async function sendMessage(value: string) {
    const content = value.trim();
    if (!content || isLoading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: nextMessages.slice(-12) }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error === "not_configured" ? text.unavailable : text.error);
        return;
      }
      if (typeof result.answer !== "string" || !result.answer.trim()) throw new Error("Empty response");
      setMessages((current) => [...current, { role: "assistant", content: result.answer }]);
    } catch {
      setError(text.error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {isOpen && (
          <motion.section initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} transition={{ duration: 0.2 }} role="dialog" aria-label={text.title} className="flex h-[min(620px,calc(100vh-110px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b131c]/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-teal-400/10 text-teal-300"><Bot size={21} /></span><div><h2 className="text-sm font-semibold text-white">{text.title}</h2><p className="text-xs text-gray-500">Daniele Porcelli</p></div></div>
              <button type="button" onClick={() => setIsOpen(false)} aria-label={locale === "it" ? "Chiudi chat" : locale === "es" ? "Cerrar chat" : "Close chat"} className="rounded-full p-2 text-gray-400 hover:bg-white/10 hover:text-white"><X size={18} /></button>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
              <div className="max-w-[90%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-6 text-gray-200">{text.welcome}</div>
              {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "ml-auto rounded-tr-md bg-teal-400 text-[#07100f]" : "rounded-tl-md border border-white/10 bg-white/[0.05] text-gray-200"}`}>{message.content}</div>)}
              {isLoading && <div className="flex items-center gap-2 text-xs text-gray-400"><LoaderCircle size={15} className="animate-spin" />{locale === "it" ? "Sto pensando…" : locale === "es" ? "Estoy pensando…" : "Thinking…"}</div>}
              {error && <p className="rounded-xl border border-amber-300/15 bg-amber-300/[0.06] px-3 py-2 text-xs leading-5 text-amber-100">{error}</p>}
              {messages.length === 0 && <div className="flex flex-wrap gap-2">{text.suggestions.map((suggestion) => <button key={suggestion} type="button" disabled={isLoading} onClick={() => void sendMessage(suggestion)} className="rounded-full border border-teal-400/20 px-3 py-2 text-left text-xs text-teal-200 transition hover:border-teal-300/50 hover:bg-teal-300/10">{suggestion}</button>)}</div>}
              <div ref={bottomRef} />
            </div>

            <form onSubmit={(event) => { event.preventDefault(); void sendMessage(draft); }} className="flex items-center gap-2 border-t border-white/10 p-3">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={1200} placeholder={text.placeholder} aria-label={text.placeholder} disabled={isLoading} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-teal-400/50 disabled:opacity-60" />
              <button type="submit" disabled={isLoading || !draft.trim()} aria-label={text.send} className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-400 text-[#07100f] transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-40"><Send size={17} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button type="button" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, type: "spring", stiffness: 280, damping: 20 }} onClick={() => setIsOpen((open) => !open)} aria-label={text.open} aria-expanded={isOpen} className="flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-400 px-4 py-3 font-semibold text-[#07100f] shadow-lg shadow-teal-950/30 transition hover:bg-teal-300">
        {isOpen ? <X size={19} /> : <MessageCircle size={19} />}<span className="text-sm">AI</span>
      </motion.button>
    </div>
  );
}