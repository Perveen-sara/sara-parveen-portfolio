import React from "react";
import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin,
  Mail, Menu, X, Code2, Sparkles, Terminal, Send, CheckCircle2, AlertCircle,
  MapPin, ExternalLink, BriefcaseBusiness, Trophy, Layers3
} from "lucide-react";
import { profile } from "./data/profile";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

function SectionHeading({ eyebrow, title, number }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span>{number}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [formState, setFormState] = useState({ loading: false, type: "", message: "" });

  const navItems = [
    ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"],
    ["Projects", "#projects"], ["Contact", "#contact"]
  ];

  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submitContact(event) {
    event.preventDefault();
    setFormState({ loading: true, type: "", message: "" });
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to send your message.");
      setFormState({
        loading: false,
        type: "success",
        message: data.message + (data.emailNotificationSent ? " I'll get back to you soon." : " Your message is saved; email notification may not be configured yet.")
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      setFormState({ loading: false, type: "error", message: error.message || "Something went wrong. Please try again." });
    }
  }

  return (
    <>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Sara Perveen home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SARA PERVEEN</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" />{profile.availability}</div>
            <p className="hero-kicker">HELLO, I'M {profile.firstName.toUpperCase()} <span>✳</span></p>
            <h1>Building for<br /><span className="gradient-text">what's next.</span></h1>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-card">
              <div className="card-top"><span>DEVELOPER / PORTFOLIO</span><span className="live-indicator">● LIVE</span></div>
              <div className="code-window">
                <div className="window-dots"><i /><i /><i /></div>
                <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</div>
                <div className="code-line indent"><span className="line-no">02</span>name: <span className="code-green">'Sara'</span>,</div>
                <div className="code-line indent"><span className="line-no">03</span>stack: <span className="code-green">'MERN'</span>,</div>
                <div className="code-line indent"><span className="line-no">04</span>focus: <span className="code-green">'Building'</span>,</div>
                <div className="code-line indent"><span className="line-no">05</span>mindset: <span className="code-green">'Always learning'</span></div>
                <div className="code-line"><span className="line-no">06</span>{"}"};</div>
                <div className="code-line code-comment"><span className="line-no">07</span>// turning ideas into reality</div>
                <div className="code-cursor" />
              </div>
              <div className="card-bottom"><span><Code2 size={14} /> FULL-STACK DEVELOPER</span><span>INDIA · {new Date().getFullYear()}</span></div>
            </div>
            <div className="floating-chip chip-one"><Sparkles size={15} /> Creative problem solver</div>
            <div className="floating-chip chip-two"><Terminal size={15} /> MERN stack</div>
            <div className="hero-orb"><span>S</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="stats-strip section-wrap">
          {profile.stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity turned into <span className="gradient-text">creation.</span></>} />
          <div className="about-grid">
            <div className="about-lead"><span className="big-quote">“</span><p>{profile.about[0]}</p></div>
            <div className="about-detail"><p>{profile.about[1]}</p><div className="location-line"><MapPin size={15} /> Based in {profile.location} <span className="separator">/</span> Open to opportunities</div><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading number="02" eyebrow="MY TOOLKIT" title={<>Tools I use to make <span className="gradient-text">things happen.</span></>} />
          <div className="skills-grid">
            {profile.skills.map((group, index) => <article className="skill-card" key={group.group}><div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Layers3 size={19} /></div><h3>{group.group}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <SectionHeading number="03" eyebrow="WHERE I'VE CONTRIBUTED" title={<>Learning by <span className="gradient-text">building.</span></>} />
          <div className="experience-list">
            {profile.experience.map((item, index) => <article className="experience-item" key={item.role}><div className="experience-index">0{index + 1}</div><div className="experience-main"><div className="experience-title"><h3>{item.role}</h3><span>{item.period}</span></div><p className="experience-company">{item.company}</p><p className="muted">{item.description}</p></div><BriefcaseBusiness className="experience-icon" size={22} /></article>)}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading number="04" eyebrow="SELECTED WORK" title={<>Ideas made <span className="gradient-text">real.</span></>} />
          <div className="projects-grid">
            {profile.projects.map((project, index) => <article className="project-card" key={project.name}>
              <div className={`project-visual visual-${index % 3}`}><span className="project-number">0{index + 1}</span><div className="project-glyph">{index % 3 === 0 ? <Code2 size={48} /> : index % 3 === 1 ? <Sparkles size={48} /> : <Layers3 size={48} />}</div><span className="project-type">{project.type}</span></div>
              <div className="project-info"><div className="project-title-row"><h3>{project.name}</h3><div className="project-links">{project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><ExternalLink size={17} /></a>}<a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={17} /></a></div></div><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap content-section achievements-section">
          <div><SectionHeading number="05" eyebrow="MILESTONES" title={<>Small wins. <span className="gradient-text">Big motivation.</span></>} /></div>
          <div className="achievement-list">{profile.achievements.map((item, index) => <div className="achievement" key={item}><span className="achievement-icon"><Trophy size={17} /></span><span>{item}</span><span className="achievement-index">0{index + 1}</span></div>)}</div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-copy">
              <div className="eyebrow"><span>06</span><i /> HAVE A PROJECT IN MIND?</div>
              <h2>Let's make<br /><span className="gradient-text">something great.</span></h2>
              <p>Have an opportunity, an idea, or just want to say hello? Send me a message. It goes straight to my inbox.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email} <ArrowUpRight size={16} /></a>
              <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-heading"><span> SEND A MESSAGE</span><span className="form-secure"> <span className="status-dot" /> DIRECT & SECURE</span></div>
              <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Jane Smith" required maxLength="80" /></label><label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="jane@email.com" required /></label></div>
              <label>Subject<input name="subject" value={form.subject} onChange={updateForm} placeholder="Let's work together" maxLength="120" /></label>
              <label>Your message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about what you have in mind..." required minLength="10" maxLength="3000" rows="5" /></label>
              <input className="honeypot" name="website" value={form.website} onChange={updateForm} tabIndex="-1" autoComplete="off" aria-hidden="true" />
              <button className="button button-primary submit-button" type="submit" disabled={formState.loading}>{formState.loading ? "Sending..." : "Send message"} <Send size={16} /></button>
              {formState.message && <div className={`form-feedback ${formState.type}`} role="status">{formState.type === "success" ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}{formState.message}</div>}
              <p className="form-note">Your details are only used to respond to your message.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SARA PERVEEN</span></a><span>Designed & built with care · {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>
    </>
  );
}

export default App;
