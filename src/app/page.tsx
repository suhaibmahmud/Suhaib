"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Send,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type Project = {
  title: string;
  scope: string;
  overview: string;
  achievements: string[];
  stack: string[];
  metric?: string;
  kind: "ai" | "crm";
};

const projects: Project[] = [
  {
    title: "SpeakSign AI",
    scope: "Bi-Directional Pakistani Sign Language Translator",
    overview: "A complete bi-directional sign language recognition and generation pipeline converting PSL video into synthesized Urdu/English text and translating spoken or written text back into animated 3D sign skeleton avatars.",
    achievements: ["Built a novel video dataset with 400+ samples across 20 sentence-level classes.", "Created an end-to-end keypoint extraction and temporal sequence classification pipeline with OpenCV, MediaPipe, and bidirectional LSTM/GRU architectures.", "Evaluated GRU, RNN, and LSTM models and achieved over 85% continuous sequence recognition accuracy.", "Integrated 3D skeleton avatar rendering for reverse text-to-sign visual synthesis."],
    stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "PyTorch", "LSTM", "GRU", "NumPy", "REST API", "Streamlit"],
    metric: "85%+ sequence accuracy",
    kind: "ai",
  },
  {
    title: "Lumbar Spine MRI Segmentation",
    scope: "Medical Deep Learning & Image Segmentation Pipeline",
    overview: "An automated deep learning segmentation pipeline designed to segment lumbar vertebrae and intervertebral discs from clinical MRI scans for early diagnosis of spinal stenosis.",
    achievements: ["Engineered DICOM/MRI normalization, CLAHE contrast equalization, and image augmentation pre-processing.", "Implemented and benchmarked U-Net and ResNet backbone architectures for fine-grained boundary detection.", "Combined a ResNet feature extractor with deep decoder heads for superior Dice coefficient scores and boundary precision."],
    stack: ["Python", "PyTorch", "Torchvision", "OpenCV", "U-Net", "ResNet", "Albumentations", "Matplotlib"],
    kind: "ai",
  },
  {
    title: "Data Center Traffic Anomaly Detection",
    scope: "Machine Learning Traineeship Project · CIS Technology Park",
    overview: "An unsupervised anomaly detection framework for enterprise data center server logs, built to identify abnormal spikes, suspicious access attempts, and packet drops.",
    achievements: ["Extracted and cleaned multi-gigabyte log streams into structured numerical time-series features.", "Trained Isolation Forest and Autoencoder models to detect anomalous system events with low false-positive rates."],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Linux", "Jupyter"],
    kind: "ai",
  },
  {
    title: "GHL Autonomous Lead Pipeline",
    scope: "Production Client Workflow · SimpleTalk AI, Florida USA",
    overview: "An end-to-end CRM lead acquisition, qualification, and retention workflow architecture for North American clients using GoHighLevel and custom webhook services.",
    achievements: ["Automated multi-channel lead engagement across SMS, email, and calendar dispatch.", "Built dynamic lead-scoring based on prospect responsiveness, reducing manual sales follow-up by over 70%.", "Implemented trigger-based pipeline transitions, review automations, and custom-field synchronization through webhooks."],
    stack: ["GoHighLevel", "Webhooks", "REST APIs", "Zapier", "Twilio", "Mailgun", "CRM Design"],
    metric: "70% less manual work",
    kind: "crm",
  },
  {
    title: "Conversational AI Lead Qualifier",
    scope: "AI Agent Engineering & Prompt Architecture",
    overview: "Prompt-engineered AI chatbot agents integrated into customer-facing widgets and CRM backends for 24/7 lead inquiries and appointment booking.",
    achievements: ["Engineered guarded system-prompt trees with dynamic variable injection.", "Enabled intent classification for immediate buyers, support queries, and cold inquiries, tagging CRM records accordingly."],
    stack: ["OpenAI API", "Claude", "Prompt Engineering", "Python", "CRM Webhooks", "JSON Schema"],
    metric: "Instant inbound triage",
    kind: "crm",
  },
  {
    title: "Data Center Inventory Manager",
    scope: "Full-Stack Web System & Server Deployment",
    overview: "An internal server and hardware inventory application that replaced fragmented manual records with an automated relational database management platform.",
    achievements: ["Built a backend with Django ORM, PostgreSQL, and secure role-based access control.", "Configured production deployment on Ubuntu using Nginx, Gunicorn, and SSL encryption."],
    stack: ["Django", "Python", "PostgreSQL", "JavaScript", "Bootstrap", "Nginx", "Gunicorn", "Ubuntu"],
    kind: "crm",
  },
];

const skillGroups = [
  { icon: BrainCircuit, label: "Vision & Deep Learning", skills: ["OpenCV", "MediaPipe", "TensorFlow", "PyTorch", "YOLO", "U-Net", "ResNet", "LSTM", "GRU", "Video Analysis"] },
  { icon: Network, label: "CRM & Workflow Automation", skills: ["GoHighLevel", "Pipeline Architecture", "Lead Routing", "Trigger Automations", "SMS / Email", "Zapier", "Webhooks"] },
  { icon: Bot, label: "AI Agents & LLMs", skills: ["Prompt Engineering", "Function Calling", "Chatbots", "Context Management", "Guardrails"] },
  { icon: Code2, label: "Backend & Web", skills: ["Python", "SQL", "JavaScript", "HTML5", "CSS3", "Django", "Flask", "REST APIs"] },
  { icon: Database, label: "Cloud, Data & Tools", skills: ["PostgreSQL", "MySQL", "Linux", "Nginx", "Gunicorn", "Git", "Pandas", "Power BI"] },
];

const navItems = ["About", "Projects", "Experience", "Skills", "Contact"];

const introLines = ["Hello, I'm", "Suhaib", "Mahmood."];
const introLength = introLines.join("").length;

function TypedIntroduction() {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    let position = 0;
    const tick = () => {
      position += 1;
      setTyped(position);
      if (position < introLength) {
        timer = setTimeout(tick, position === introLines[0].length ? 350 : 100);
      }
    };
    const finish = () => {
      if (preference.matches) {
        clearTimeout(timer);
        setTyped(introLength);
      }
    };
    if (preference.matches) finish();
    else timer = setTimeout(tick, 450);
    preference.addEventListener("change", finish);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener("change", finish);
    };
  }, []);

  const line = (index: number) => {
    const text = introLines[index];
    const offset = introLines.slice(0, index).join("").length;
    const count = Math.max(0, Math.min(text.length, typed - offset));
    const active = (index === 0 || typed > offset) &&
      (index === introLines.length - 1 || typed <= offset + text.length);
    return (
      <span aria-hidden="true" className="relative block">
        <span className="invisible">{text}</span>
        <span className="intro-typed absolute left-0 top-0 whitespace-nowrap">
          {text.slice(0, count).split("").map((character, i) => <span key={i} className={character === "." ? "text-teal-300" : undefined}>{character}</span>)}
          {active && <span className="intro-cursor" />}
        </span>
        <span className="intro-static absolute left-0 top-0">{index === 2 ? <>Mahmood<span className="text-teal-300">.</span></> : text}</span>
      </span>
    );
  };

  return <>
    <p className="mt-8 font-mono text-sm text-indigo-300"><span className="sr-only">Hello, I&apos;m</span>{line(0)}</p>
    <h1 className="mt-2 text-5xl font-bold tracking-tight text-white sm:text-7xl"><span className="sr-only">Suhaib Mahmood.</span>{line(1)}{line(2)}</h1>
  </>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="max-w-2xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">{eyebrow}</p><h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>{text && <p className="mt-4 leading-7 text-slate-400">{text}</p>}</div>;
}

export default function Home() {
  const [track, setTrack] = useState<"ai" | "crm">("ai");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const visibleProjects = projects.filter((project) => project.kind === track);

  const jumpTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <main className="overflow-x-hidden bg-ink text-slate-200">
      <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-teal-300/15 bg-[#080b14]/90 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <button onClick={() => jumpTo("#top")} aria-label="Back to top" className="rounded-xl border border-teal-300/20 bg-teal-300/5 px-3 py-2 font-mono text-2xl font-bold tracking-tighter text-white transition hover:border-teal-300/60 hover:bg-teal-300/10">SM<span className="text-teal-300">.</span></button>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 lg:flex">{navItems.map((item) => <button key={item} onClick={() => jumpTo(`#${item.toLowerCase()}`)} className="nav-link relative rounded-full px-4 py-2.5 text-lg font-semibold text-slate-200 transition hover:bg-teal-300/10 hover:text-teal-200">{item}</button>)}</nav>
          <button onClick={() => jumpTo("#contact")} className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-5 py-2.5 text-base font-bold text-slate-950 shadow-[0_0_24px_rgba(94,234,212,0.15)] transition hover:shadow-[0_0_30px_rgba(94,234,212,0.3)] lg:inline-flex">Hire Me <ArrowUpRight size={18} /></button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="rounded-xl border border-white/10 bg-white/5 p-3 text-teal-200 transition hover:bg-teal-300/10 lg:hidden">{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#080b14] px-5 py-4 lg:hidden">{navItems.map((item) => <button key={item} onClick={() => jumpTo(`#${item.toLowerCase()}`)} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg font-semibold text-slate-200 transition hover:bg-teal-300/10 hover:text-teal-200">{item}<ArrowUpRight size={18} className="text-teal-300" /></button>)}</nav>}
      </header>

      <section id="top" className="grid-bg relative isolate min-h-[760px] overflow-hidden pt-20">
        <div className="absolute left-[-12rem] top-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 blur-[120px]" />
        <div className="absolute right-[-10rem] top-48 -z-10 h-[24rem] w-[24rem] rounded-full bg-teal-400/10 blur-[100px]" />
        <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[1.25fr_.75fr] lg:items-center lg:pt-32">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-xs font-medium text-teal-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" /> Available for AI & Automation Roles</div>
            <TypedIntroduction />
            <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-transparent sm:text-2xl" style={{ backgroundImage: "linear-gradient(90deg, #5eead4, #a5b4fc)", backgroundClip: "text" }}>AI Engineer &amp; Workflow Automation Specialist</p>
            <p className="mt-6 max-w-xl leading-7 text-slate-400">BS Artificial Intelligence graduate with production experience spanning deep learning models, custom computer vision pipelines, and automated CRM architectures for international businesses. I turn complex data and manual workflows into self-operating, scalable engines.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => { setTrack("ai"); jumpTo("#ai-projects"); }} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-100">Explore Vision &amp; AI Work <ArrowDownRight size={16} /></button>
              <button onClick={() => { setTrack("crm"); jumpTo("#crm-workflows"); }} className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-teal-300/50 hover:bg-white/5">View CRM &amp; Automations</button>
              <div className="relative"><button onClick={() => setResumeOpen(!resumeOpen)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5">Resume <ChevronDown size={15} /></button>{resumeOpen && <div className="absolute left-0 top-full z-20 mt-2 w-60 rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl"><a href="mailto:suhaib.mahmud22@gmail.com?subject=AI%20Engineer%20Resume%20Request" className="block rounded-lg px-3 py-2 text-sm hover:bg-white/5">AI Engineer Resume (PDF)</a><a href="mailto:suhaib.mahmud22@gmail.com?subject=Automation%20Specialist%20Resume%20Request" className="block rounded-lg px-3 py-2 text-sm hover:bg-white/5">Automation Specialist Resume (PDF)</a></div>}</div>
            </div>
            <div className="mt-9 flex items-center gap-3"><a href="https://github.com/suhaibmahmud" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-teal-300/50 hover:text-teal-200"><Github size={19} /></a><a href="https://www.linkedin.com/in/suhaib-mahmood-511a7326b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-teal-300/50 hover:text-teal-200"><Linkedin size={19} /></a><span className="ml-2 hidden text-sm text-slate-500 sm:block">Islamabad, Pakistan · Remote-ready</span></div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-glow backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-teal-300 to-indigo-400 text-slate-950"><BrainCircuit size={24} /></div><div><p className="text-sm font-semibold text-white">Dual-track engineer</p><p className="text-xs text-slate-500">AI systems + automation</p></div></div><Sparkles className="text-teal-300" size={20} /></div>
            <div className="space-y-4 py-6">{[["Computer vision", "Models that see and understand", "85%+ accuracy"], ["CRM automation", "Pipelines that keep moving", "70% less manual work"], ["AI agents", "Conversations that convert", "24/7 triage"]].map(([label, sub, stat]) => <div key={label} className="flex items-center justify-between"><div><p className="text-sm font-medium text-slate-200">{label}</p><p className="text-xs text-slate-500">{sub}</p></div><span className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] text-teal-200">{stat}</span></div>)}</div>
            <div className="rounded-xl border border-indigo-400/15 bg-indigo-400/5 p-4 text-sm leading-6 text-slate-300">Building practical systems at the intersection of intelligent perception, reliable workflows, and real business outcomes.</div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-anchor mx-auto max-w-6xl px-5 py-24 sm:px-8"><SectionHeading eyebrow="01 · About" title="Engineering systems that work while you focus on the work that matters." /><div className="mt-10 grid gap-6 md:grid-cols-3">{[["Applied intelligence", "Deep learning, computer vision, and data-driven models grounded in meaningful, measurable use cases."], ["Operational leverage", "CRM architecture and workflow automations that remove bottlenecks across the customer lifecycle."], ["Production mindset", "Scalable, documented systems designed for reliability - from model pipelines to deployed web applications."]].map(([title, text], index) => <div key={title} className="rounded-2xl border border-white/10 bg-slate-900/30 p-6"><span className="font-mono text-sm text-teal-300">0{index + 1}</span><h3 className="mt-6 text-lg font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text}</p></div>)}</div></section>

      <section id="projects" className="section-anchor border-y border-white/5 bg-slate-900/20 py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="02 · Selected work" title="Two tracks. One focus: useful intelligence." text="Explore the work across computer vision, AI engineering, CRM architecture, workflow automation, and full-stack systems." /><div className="mt-10 inline-flex rounded-xl border border-white/10 bg-slate-950 p-1"><button onClick={() => setTrack("ai")} className={`rounded-lg px-3 py-2 text-sm transition sm:px-5 ${track === "ai" ? "bg-teal-300 font-semibold text-slate-950" : "text-slate-400 hover:text-white"}`}>Computer Vision &amp; AI</button><button onClick={() => setTrack("crm")} className={`rounded-lg px-3 py-2 text-sm transition sm:px-5 ${track === "crm" ? "bg-indigo-300 font-semibold text-slate-950" : "text-slate-400 hover:text-white"}`}>CRM, Workflows &amp; Web</button></div>
        <AnimatePresence mode="wait"><motion.div id={track === "ai" ? "ai-projects" : "crm-workflows"} key={track} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mt-8 grid gap-5 lg:grid-cols-3">{visibleProjects.map((project, index) => <article key={project.title} className="group flex min-h-[390px] flex-col rounded-2xl border border-white/10 bg-[#0b1020] p-6 transition hover:-translate-y-1 hover:border-teal-300/35"><div className="flex items-start justify-between gap-4"><span className="font-mono text-xs text-teal-300">0{index + 1}</span>{project.metric && <span className="rounded-full border border-teal-300/20 bg-teal-300/10 px-2.5 py-1 text-[11px] font-medium text-teal-200">{project.metric}</span>}</div><h3 className="mt-7 text-xl font-semibold leading-7 text-white">{project.title}</h3><p className="mt-2 text-xs font-medium uppercase leading-5 tracking-wide text-indigo-300">{project.scope}</p><p className="mt-4 text-sm leading-6 text-slate-400">{project.overview}</p><div className="mt-5 flex flex-wrap gap-1.5">{project.stack.slice(0, 4).map((item) => <span key={item} className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-300">{item}</span>)}{project.stack.length > 4 && <span className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-400">+{project.stack.length - 4}</span>}</div><button onClick={() => setSelectedProject(project)} className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-teal-200 transition group-hover:text-teal-100">View case study <ArrowUpRight size={16} /></button></article>)}</motion.div></AnimatePresence></div></section>

      <section id="experience" className="section-anchor mx-auto max-w-6xl px-5 py-24 sm:px-8"><SectionHeading eyebrow="03 · Experience" title="Where I&apos;ve put ideas into production." /><div className="relative mt-12 max-w-4xl border-l border-white/10 pl-7 sm:pl-10">{[{ company: "SimpleTalk AI", place: "Florida, USA · Remote", role: "AI Automation Specialist / CRM & Workflow Engineer", tenure: "Apr 2026 – Present", points: ["Design and deploy end-to-end automated pipelines and AI agent workflows for US-based clients.", "Engineer GoHighLevel workflows for sales pipelines, contact nurturing, lead scoring, and automated scheduling.", "Develop prompts for AI agents to qualify prospects in real time and trigger multi-channel sequences.", "Translate business requirements into scalable, reliable architectures with minimal manual intervention."] }, { company: "CIS Technology Park", place: "Islamabad, Pakistan · Onsite", role: "Software & AI Trainee", tenure: "Aug 2025 – Oct 2025", points: ["Built and deployed a conversational Python AI chatbot for enterprise FAQ and support inquiries.", "Benchmarked anomaly detection algorithms on massive data center logs.", "Architected and deployed a Django inventory application on Ubuntu Linux servers with complete documentation."] }].map((job) => <div key={job.company} className="relative pb-12 last:pb-0"><span className="absolute -left-[35px] top-1 h-4 w-4 rounded-full border-4 border-ink bg-teal-300 sm:-left-[47px]" /><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xl font-semibold text-white">{job.company}</p><span className="font-mono text-xs text-teal-200">{job.tenure}</span></div><p className="mt-1 text-sm text-indigo-300">{job.role} · {job.place}</p><ul className="mt-5 space-y-3">{job.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-400"><CheckCircle2 className="mt-1 shrink-0 text-teal-300" size={14} />{point}</li>)}</ul></div>)}</div></section>

      <section id="skills" className="section-anchor border-y border-white/5 bg-slate-900/20 py-24"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="04 · Technical toolkit" title="A practical, cross-functional skill set." text="Built around the full journey from data and models through automated workflows and deployed applications." /><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{skillGroups.map(({ icon: Icon, label, skills }) => <div key={label} className="rounded-2xl border border-white/10 bg-[#0b1020] p-5"><div className="flex items-center gap-3"><div className="rounded-lg bg-teal-300/10 p-2 text-teal-300"><Icon size={18} /></div><h3 className="text-sm font-semibold text-white">{label}</h3></div><div className="mt-5 flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400">{skill}</span>)}</div></div>)}</div></div></section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_.9fr]"><div><SectionHeading eyebrow="05 · Education" title="Curious by training. Competitive by nature." /><div className="mt-8 space-y-5"><div className="flex gap-4"><GraduationCap className="mt-1 text-teal-300" /><div><p className="font-semibold text-white">Bachelor of Science in Artificial Intelligence</p><p className="mt-1 text-sm leading-6 text-slate-400">National University of Technology (NUTECH), Islamabad, Pakistan · Oct 2022 – Jul 2026</p></div></div><div className="flex gap-4"><Code2 className="mt-1 text-indigo-300" /><p className="text-sm leading-6 text-slate-400">Coursework: Deep Learning, Computer Vision, Data Mining, Web Technologies, Operating Systems, Software Engineering, and RESTful APIs.</p></div><div className="flex gap-4"><Trophy className="mt-1 text-amber-300" /><p className="text-sm leading-6 text-slate-400">2nd Runner-Up, NUTECH Inter-Departmental Badminton Championship - a reflection of discipline, resilience, and active teamwork.</p></div></div></div><div className="rounded-3xl border border-teal-300/15 bg-gradient-to-br from-teal-300/10 to-indigo-400/10 p-8"><p className="font-mono text-sm text-teal-200">Currently available</p><h3 className="mt-4 text-2xl font-semibold text-white">Open to global remote and hybrid opportunities.</h3><p className="mt-4 leading-7 text-slate-400">For AI engineering, computer vision, CRM automation, or workflow systems, let&apos;s discuss the problem worth solving.</p><button onClick={() => jumpTo("#contact")} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">Start a conversation <Send size={15} /></button></div></section>

      <section id="contact" className="section-anchor border-t border-white/5 bg-[#070a12] py-24"><div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]"><div><SectionHeading eyebrow="06 · Contact" title="Let&apos;s build something that moves on its own." /><p className="mt-5 max-w-md leading-7 text-slate-400">Whether you need an intelligent vision pipeline, a reliable CRM engine, or an AI agent that makes your team faster, I&apos;d be glad to hear about it.</p><div className="mt-8 space-y-4"><a href="mailto:suhaib.mahmud22@gmail.com" className="flex items-center gap-3 text-sm text-slate-300 transition hover:text-teal-200"><Mail size={18} className="text-teal-300" />suhaib.mahmud22@gmail.com</a><p className="flex items-center gap-3 text-sm text-slate-300"><MapPin size={18} className="text-teal-300" />Islamabad, Pakistan</p></div></div><form onSubmit={submitForm} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm text-slate-300">Name<input required name="name" className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm outline-none transition focus:border-teal-300" placeholder="Your name" /></label><label className="text-sm text-slate-300">Email<input required type="email" name="email" className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm outline-none transition focus:border-teal-300" placeholder="you@company.com" /></label></div><label className="mt-5 block text-sm text-slate-300">Project type<select name="projectType" className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm text-slate-300 outline-none focus:border-teal-300"><option>AI / Computer Vision</option><option>CRM / Workflow Automation</option><option>AI Agent / LLM Integration</option><option>Web Application</option><option>Other</option></select></label><label className="mt-5 block text-sm text-slate-300">Message<textarea required name="message" rows={4} className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm outline-none transition focus:border-teal-300" placeholder="Tell me a little about your project..." /></label><button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-200">Send project inquiry <Send size={16} /></button>{sent && <p className="mt-4 text-center text-sm text-teal-200">Thanks - your inquiry is ready to send. I&apos;ll be in touch shortly.</p>}</form></div></section>
      <footer className="border-t border-white/5 px-5 py-7 text-center text-xs text-slate-500">© {new Date().getFullYear()} Suhaib Mahmood. Built for intelligent systems and scalable workflows.</footer>

      <AnimatePresence>{selectedProject && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm" onMouseDown={() => setSelectedProject(null)}><motion.div initial={{ scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }} onMouseDown={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1020] p-6 sm:p-8"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-medium uppercase tracking-wider text-teal-300">{selectedProject.scope}</p><h2 className="mt-2 text-2xl font-semibold text-white">{selectedProject.title}</h2></div><button onClick={() => setSelectedProject(null)} aria-label="Close project details" className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"><X size={20} /></button></div><p className="mt-5 leading-7 text-slate-400">{selectedProject.overview}</p><h3 className="mt-7 font-semibold text-white">Technical highlights</h3><ul className="mt-3 space-y-3">{selectedProject.achievements.map((achievement) => <li key={achievement} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 shrink-0 text-teal-300" size={15} />{achievement}</li>)}</ul><div className="mt-7 flex flex-wrap gap-2">{selectedProject.stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">{item}</span>)}</div><a href="https://github.com/suhaibmahmud" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-teal-100"><Github size={16} /> Visit GitHub <ArrowUpRight size={15} /></a></motion.div></motion.div>}</AnimatePresence>
    </main>
  );
}
