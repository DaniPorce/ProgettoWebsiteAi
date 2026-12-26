"use client";

import Image from "next/image";
import ChatWidget from "./ChatWidget";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Bot,
  Terminal,
  ExternalLink,
  GraduationCap,
  Globe,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const experienceKeys = ["domus", "withsecure", "makerlab", "teacher", "technical"] as const;
const languageLabels = { it: "IT", en: "EN", es: "ES" } as const;

const skillGroups = [
  { key: "programming", icon: Code2, skills: ["Python", "Java", "C", "C++", "JavaScript", "HTML", "CSS"] },
  { key: "databases", icon: Terminal, skills: ["SQL", "MySQL", "PostgreSQL", "SQL Server", "MongoDB"] },
  { key: "tools", icon: BriefcaseBusiness, skills: ["Git", "GitHub", "Bitbucket", "Jenkins", "Postman", "JUnit"] },
  { key: "artificialIntelligence", icon: Bot, skills: ["LLM", "AI Agents", "Tool Calling", "Ollama", "ChatGPT", "Claude Code", "Codex", "Gemini", "Perplexity"] },
  { key: "productivity", icon: Globe, skills: ["Excel", "Word", "PowerPoint", "Google Workspace", "Jira", "Confluence"] },
  { key: "systems", icon: Terminal, skills: ["Windows", "Linux", "macOS"] },
] as const;

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};

export default function Home() {
  const t = useTranslations();
  const locale = useLocale() as keyof typeof languageLabels;
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);
  const [expandedEducation, setExpandedEducation] = useState<string | null>(null);
  const contactSubject = locale === "it"
    ? "Nuova opportunità - Daniele Porcelli"
    : locale === "es"
      ? "Nueva oportunidad - Daniele Porcelli"
      : "New opportunity - Daniele Porcelli";
  const mailto = `mailto:danieleporcelli123@gmail.com?subject=${encodeURIComponent(contactSubject)}`;
  const stats = locale === "it"
    ? [["91/110", "Voto di laurea"], ["3+", "Aree di esperienza"], ["AI", "Progetti personali"]]
    : locale === "es"
      ? [["91/110", "Nota de graduación"], ["3+", "Áreas de experiencia"], ["IA", "Proyectos personales"]]
      : [["91/110", "Degree grade"], ["3+", "Areas of experience"], ["AI", "Personal projects"]];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080d16] text-white">
      <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-white/10 bg-[#080d16]/85 px-5 py-4 backdrop-blur-xl md:px-12">
        <a href={`/${locale}`} className="text-lg font-bold tracking-widest" aria-label="Daniele Porcelli home">DP<span className="text-teal-400">.</span></a>
        <div className="hidden gap-5 text-sm text-gray-400 lg:flex">
          <a href="#about" className="transition hover:text-teal-400">{t("Navigation.about")}</a>
          <a href="#experience" className="transition hover:text-teal-400">{t("Navigation.experience")}</a>
          <a href="#education" className="transition hover:text-teal-400">{t("Navigation.education")}</a>
          <a href="#skills" className="transition hover:text-teal-400">{t("Navigation.skills")}</a>
          <a href="#projects" className="transition hover:text-teal-400">{t("Navigation.projects")}</a>
          <a href="#contact" className="transition hover:text-teal-400">{t("Navigation.contact")}</a>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-white/10 p-1" aria-label="Language">
            {Object.entries(languageLabels).map(([code, label]) => (
              <a key={code} href={`/${code}`} aria-current={locale === code ? "page" : undefined} aria-label={`Language: ${label}`} className={`rounded-full px-2 py-1 text-[11px] font-semibold transition ${locale === code ? "bg-teal-400 text-[#07100f]" : "text-gray-400 hover:text-white"}`}>
                {label}
              </a>
            ))}
          </div>
          <a href={mailto} className="rounded-full border border-teal-400/40 px-4 py-2 text-sm text-teal-300 transition hover:bg-teal-400 hover:text-black">{t("Hero.contactMe")}</a>
        </div>
      </motion.nav>

      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 md:px-16">
        <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[130px]" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <motion.p variants={reveal} initial="hidden" animate="visible" className="mb-7 text-sm uppercase tracking-[0.3em] text-teal-400">Computer Science · Technology · AI</motion.p>
            <motion.h1 variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-6xl font-bold leading-tight tracking-tight md:text-8xl">
              Daniele<br /><span className="bg-gradient-to-r from-teal-300 to-blue-400 bg-clip-text text-transparent">Porcelli.</span>
            </motion.h1>
            <motion.p variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">{t("Hero.description")}</motion.p>
            <motion.div variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="flex items-center gap-2 rounded-full bg-teal-400 px-7 py-4 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-teal-300">{t("Hero.viewProjects")} <ArrowUpRight size={18} /></a>
              <a href={mailto} className="rounded-full border border-white/20 px-7 py-4 text-white transition hover:border-teal-400">{t("Hero.contactMe")}</a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.45 }} className="mt-16 flex flex-wrap gap-8 text-sm text-gray-500 sm:gap-10">
              {stats.map(([value, label]) => <div key={label}><p className="mb-1 text-3xl font-bold text-white">{value}</p><p>{label}</p></div>)}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.94, x: 24 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.2 }} className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-teal-400/30 to-blue-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101b29] p-2 shadow-2xl shadow-black/40">
              <Image src="/885F0725-F63A-4BFD-9BF0-DE63DD7CD28E.png" alt="Portrait of Daniele Porcelli" width={800} height={1000} priority className="h-auto w-full rounded-[1.5rem] object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-[#101b29] px-5 py-3 shadow-xl"><p className="text-sm font-semibold text-white">Daniele Porcelli</p><p className="text-xs text-teal-400">{t("Hero.role")}</p></div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-gray-500 md:block"><ArrowDown /></div>
      </section>

      <section id="about" className="border-t border-white/10 px-6 py-24 md:px-16 md:py-28">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("About.eyebrow")}</p><h2 className="mb-8 text-4xl font-bold md:text-5xl">{t("About.title")}</h2>
          <p className="max-w-3xl text-lg leading-8 text-gray-400">{t("About.description")}</p><p className="mt-5 max-w-3xl text-lg leading-8 text-gray-400">{t("About.secondParagraph")}</p>
        </motion.div>
      </section>

      <section id="experience" className="bg-[#0d1521] px-6 py-24 md:px-16 md:py-28">
        <div className="mx-auto max-w-7xl"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("Experience.eyebrow")}</p><h2 className="mb-14 text-4xl font-bold">{t("Experience.title")}</h2></motion.div>
          <div className="max-w-4xl space-y-10">{experienceKeys.map((key, index) => <motion.div key={key} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.04 }} className="grid gap-3 border-l border-teal-400/40 pl-7 md:grid-cols-[190px_1fr]"><span className="text-sm text-teal-400">{t(`Experience.items.${key}.period`)}</span><div><h3 className="text-xl font-semibold">{t(`Experience.items.${key}.role`)}</h3><p className="mt-1 text-sm text-teal-300">{t(`Experience.items.${key}.company`)} · {t(`Experience.items.${key}.location`)}</p><p className="mt-4 leading-7 text-gray-400">{t(`Experience.items.${key}.description`)}</p></div></motion.div>)}</div>
        </div>
      </section>

      <section id="education" className="px-6 py-24 md:px-16 md:py-28">
        <div className="mx-auto max-w-7xl"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("Education.eyebrow")}</p><h2 className="mb-12 text-4xl font-bold">{t("Education.title")}</h2></motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {["degree", "diploma"].map((item, index) => {
              const gradeKey = item === "degree" ? "degreeGrade" : "diplomaGrade";
              const schoolKey = item === "degree" ? "university" : "school";
              const isExpanded = expandedEducation === item;
              return (
                <motion.div key={item} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.1 }} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:border-teal-400/40">
                  <GraduationCap className="mb-6 text-teal-400" size={30} />
                  <h3 className="text-xl font-semibold">{t(`Education.${item}`)}</h3>
                  <p className="mt-3 text-gray-400">{t(`Education.${schoolKey}`)}</p>
                  <button type="button" aria-expanded={isExpanded} onClick={() => setExpandedEducation(isExpanded ? null : item)} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-300 hover:text-teal-200">
                    {isExpanded ? t("Actions.hideDetails") : t("Actions.showGrade")}
                    <ChevronDown size={16} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>
                  {isExpanded && <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-lg border border-teal-400/15 bg-teal-400/[0.06] px-4 py-3 text-sm text-teal-200">{t(`Education.${gradeKey}`)}</motion.p>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="bg-[#0d1521] px-6 py-24 md:px-16 md:py-28">
        <div className="mx-auto max-w-7xl"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("Skills.eyebrow")}</p><h2 className="mb-12 text-4xl font-bold">{t("Skills.title")}</h2></motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              const isExpanded = expandedSkill === group.key;
              return (
                <motion.div key={group.key} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 3) * 0.07 }} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-teal-400/40">
                  <button type="button" aria-expanded={isExpanded} onClick={() => setExpandedSkill(isExpanded ? null : group.key)} className="flex w-full items-center gap-4 text-left">
                    <Icon className="shrink-0 text-teal-400" size={24} />
                    <span className="flex-1 font-semibold text-teal-300">{t(`Skills.${group.key}`)}<span className="ml-2 text-xs font-normal text-gray-500">{group.skills.length}</span></span>
                    <ChevronDown size={18} className={`text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>
                  {isExpanded && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300">{skill}</span>)}</motion.div>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-24 md:px-16 md:py-28">
        <div className="mx-auto max-w-7xl"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("Projects.eyebrow")}</p><h2 className="mb-8 text-4xl font-bold">{t("Projects.title")}</h2><p className="mb-10 max-w-2xl text-gray-400">{t("Projects.description")}</p></motion.div>
          <div className="max-w-3xl">
            {["aiAgent"].map((item, index) => {
              const title = t(`Projects.${item}Title`);
              const subject = locale === "it" ? `Informazioni sul progetto: ${title}` : locale === "es" ? `Información sobre el proyecto: ${title}` : `Project information: ${title}`;
              const projectMailto = `mailto:danieleporcelli123@gmail.com?subject=${encodeURIComponent(subject)}`;
              return (
                <motion.a key={item} href={projectMailto} aria-label={`${t("Actions.askAbout")} ${title}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.1 }} className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/[0.05]">
                  <Bot className="mb-6 text-teal-400" size={32} />
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-4 leading-7 text-gray-400">{t(`Projects.${item}Description`)}</p>
                  <p className="mt-6 text-sm text-teal-300">{t(`Projects.${item}Stack`)}</p>
                  {index === 0 && <span className="mt-5 inline-block rounded-full border border-teal-400/30 px-3 py-1 text-xs text-teal-300">{t("Projects.aiAgentStatus")}</span>}
                  <span className="mt-7 flex items-center gap-2 text-sm font-semibold text-teal-300">{t("Actions.askAbout")} <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 px-6 py-24 text-center md:px-16 md:py-28">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mx-auto max-w-3xl"><p className="mb-4 text-sm uppercase tracking-widest text-teal-400">{t("Contact.eyebrow")}</p><h2 className="text-4xl font-bold md:text-6xl">{t("Contact.title")}</h2><p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">{t("Contact.description")}</p><a href={mailto} className="mt-10 inline-flex items-center gap-3 rounded-full bg-teal-400 px-8 py-4 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-teal-300"><Mail size={18} />{t("Contact.email")}</a><div className="mt-10 flex justify-center gap-8 text-gray-400"><a href="https://github.com/DaniPorce" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-teal-400">GitHub <ExternalLink size={15} /></a><a href={mailto} className="inline-flex items-center gap-2 transition hover:text-teal-400">danieleporcelli123@gmail.com <Mail size={15} /></a></div><p className="mt-16 text-sm text-gray-600">© 2026 Daniele Porcelli · {t("Footer.rights")}</p></motion.div>
      </section>
      <ChatWidget />
    </main>
  );
}
