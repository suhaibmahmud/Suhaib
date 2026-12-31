"use client";

import { useRef, useState } from "react";
import {
  ArrowDown, ArrowDownToLine, ArrowUpRight, ArrowUp, Check, Copy,
  Github, Linkedin, Mail, Menu, X, MessageSquare, CalendarCheck, Users,
  Hand, BrainCircuit, Server, Bot
} from "lucide-react";
import { jobs, projects, skillGroups } from "./profile";
import Image from "next/image";
import ContactForm from "./ContactForm";
import { email } from "./contact";


const navigation = ["Home", "Projects", "Experience", "Skills", "Contact"];
const filters = ["All", "AI & Vision", "Automation", "Web"] as const;
const work = [
  { project: projects[0], category: filters[1], icon: Hand, color: "cyan" },
  { project: projects[3], category: filters[2], icon: Users, color: "purple" },
  { project: projects[1], category: filters[1], icon: BrainCircuit, color: "blue" },
  { project: projects[4], category: filters[2], icon: Bot, color: "blue" },
  { project: projects[2], category: filters[1], icon: Server, color: "cyan" },
  { project: projects[5], category: filters[3], icon: Server, color: "purple" }
];

function Profiles() {
  return (
    <div className="profiles">
      <a href="https://github.com/suhaibmahmud" aria-label="GitHub"><Github /></a>
      <a href="https://www.linkedin.com/in/suhaib-mahmood-511a7326b/" aria-label="LinkedIn"><Linkedin /></a>
      <a href={`mailto:${email}`} aria-label="Email Suhaib"><Mail /></a>
    </div>
  );
}

function CopyEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy");
    }
  }
  return (
    <button onClick={copy} aria-label="Copy email address" className="copy">
      {status === "Copied" ? <Check /> : <Copy />}
      <span role="status">{status}</span>
    </button>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState(projects[0]);
  const details = useRef<HTMLDialogElement>(null);

  return (
    <>
      <header onKeyDown={event => {
        if (event.key === "Escape") setMenu(false);
      }}>
        <div className="wrap bar">
          <a className="logo" href="#home" onClick={() => setMenu(false)} aria-label="Suhaib Mahmood home">
            <span>&lt;</span>SM<span>/&gt;</span>
          </a>
          <nav id="links" className={menu ? "open" : ""}>
            {navigation.map(item => (
              <a key={item} href={"#" + item.toLowerCase()} onClick={() => setMenu(false)}>{item}</a>
            ))}
          </nav>
          <a className="btn talk" href="#contact" onClick={() => setMenu(false)}>Let’s talk <ArrowUpRight /></a>
          <button className="menu" aria-controls="links" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <p className="available">Available for work</p>
              <h1 aria-label="Suhaib Mahmood">
                {Array.from("Suhaib Mahmood.", (letter, index) => letter === " "
                  ? <br key={index} />
                  : <b key={index} aria-hidden="true" style={{ animationDelay: index * 85 + "ms" }}>{letter}</b>
                )}
              </h1>
              <p className="role">AI Engineer &amp; Automation Specialist</p>
              <p className="summary">I build computer vision systems and AI agents. My CRM automations cut manual sales follow-up by over 70%.</p>
              <div className="actions">
                <a className="btn primary" href="#projects">View projects <ArrowDown /></a>
                <a className="btn" href="/Suhaib-Mahmood-CV.pdf" download><ArrowDownToLine /> Download CV</a>
              </div>
              <Profiles />
            </div>
            <div className="art" aria-hidden="true">
              <picture>
                <source media="(max-width: 950px)" srcSet="/trefoil-460.webp" />
                <Image src="/trefoil-820.webp" width={820} height={820} alt="" loading="eager" fetchPriority="high" unoptimized />
              </picture>
            </div>
          </div>
        </section>

        <section id="projects" className="wrap block-section">
          <div className="section-top">
            <h2>Selected projects<span>.</span></h2>
            <div className="filters" aria-label="Filter projects" role="group">
              {filters.map(name => (
                <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>
              ))}
            </div>
          </div>
          <div className="grid-work">
            {work.filter(item => filter === "All" || item.category === filter).map(({ project, category, icon: Icon, color }) => (
              <button className="card" key={project.title} onClick={() => {
                setSelected(project);
                details.current?.showModal();
              }}>
                <span className={`preview ${color}`} aria-hidden="true">
                  {category === "Automation" && <><MessageSquare /><i /></>}
                  <Icon />
                  {category === "Automation" && <><i /><CalendarCheck /></>}
                </span>
                <span className="info">
                  <span className="category">{category}<ArrowUpRight /></span>
                  <strong>{project.title}</strong>
                  <span>{project.metric || project.scope}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap block-section">
          <h2>Experience<span>.</span></h2>
          {jobs.map(job => (
            <article key={job.company}>
              <div><h3>{job.company}</h3><p>{job.tenure}</p><p>{job.place}</p></div>
              <div><h3>{job.role}</h3><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
            </article>
          ))}
          <article>
            <h3>Education</h3>
            <div><h3>BS in Artificial Intelligence</h3><p>National University of Technology (NUTECH), Islamabad · Oct 2022 – Jul 2026</p></div>
          </article>
        </section>

        <section id="skills" className="wrap block-section">
          <h2>Technical skills<span>.</span></h2>
          {skillGroups.map(({icon: Icon, label, skills}) => (
            <article key={label}>
              <h3><Icon />{label}</h3>
              <div className="tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </section>

        <section id="contact">
          <div className="wrap block-section">
            <h2>Let’s work together<span>.</span></h2>
            <p>Based in Islamabad, Pakistan. Open to freelance projects and remote or hybrid roles.</p>
            <ContactForm />
            <div className="address"><a href={`mailto:${email}`}>{email}</a><CopyEmail /></div>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} Suhaib Mahmood <Profiles /><a href="#home" aria-label="Back to top"><ArrowUp /></a></footer>

      <dialog ref={details} aria-labelledby="project-name" onClick={event => {
        if (event.target === event.currentTarget) details.current?.close();
      }}>
        <div className="detail">
          <button aria-label="Close details" onClick={() => details.current?.close()}><X /></button>
          <p className="category">{selected.scope}</p>
          <h2 id="project-name">{selected.title}</h2>
          <p>{selected.overview}</p>
          <ul>{selected.achievements.map(point => <li key={point}>{point}</li>)}</ul>
          <div className="tags">{selected.stack.map(skill => <span key={skill}>{skill}</span>)}</div>
          <a className="btn primary" href="#contact" onClick={() => details.current?.close()}>Discuss this work <ArrowUpRight /></a>
        </div>
      </dialog>
    </>
  );
}
