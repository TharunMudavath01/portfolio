import { useState, useEffect, useRef } from 'react'
import './App.css'

function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const links = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact']

  return (
    <header>
      <div className="container nav">
        <a href="#home" className="logo">&lt;Tharun /&gt;</a>
        <nav>
          <ul className={`nav-links ${open ? 'active' : ''}`}>
            {links.map(l => (
              <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>
            ))}
            <li>
              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                {theme === 'dark' ? '\u2600' : '\u263E'}
              </button>
            </li>
          </ul>
          <div className="hamburger" onClick={() => setOpen(p => !p)}>&#9776;</div>
        </nav>
      </div>
    </header>
  )
}

function Section({ id, title, children, className }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id={id} ref={ref} className={`section-animate ${visible ? 'visible' : ''} ${className || ''}`}>
      <div className="container">
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="greeting">Hello, I'm</p>
          <h1>Mudavath Tharun</h1>
          <p className="subtitle">IT Graduate | Associate at TCS | Cloud Enthusiast</p>
          <p className="tagline">Building reliable solutions with Java, SQL &amp; Azure</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="avatar">MT</div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About Me" className="about">
      <div className="about-content">
        <p>
          I am a 2024 IT graduate currently working as an Associate at <strong>Tata Consultancy Services (TCS)</strong> since May 2025.
          I have a strong foundation in <strong>Java</strong>, <strong>SQL</strong>, and <strong>Azure cloud fundamentals</strong>.
        </p>
        <p>
          I hold the <strong>Microsoft Azure Fundamentals (AZ-900)</strong> certification and am passionate
          about cloud computing, backend development, and solving real-world problems through technology.
        </p>
      </div>
    </Section>
  )
}

const skillData = [
  { title: 'Languages', items: ['Java (Core & OOP)', 'SQL', 'HTML / CSS / JavaScript'] },
  { title: 'Cloud', items: ['Microsoft Azure (AZ-900)', 'Azure Virtual Machines', 'Azure Storage & Networking'] },
  { title: 'Tools & Platforms', items: ['Git & GitHub', 'VS Code', 'Eclipse / IntelliJ'] },
  { title: 'Soft Skills', items: ['Problem Solving', 'Team Collaboration', 'Quick Learner'] },
]

function Skills() {
  return (
    <Section id="skills" title="Skills &amp; Certifications" className="skills">
      <div className="skills-grid">
        {skillData.map(s => (
          <div className="skill-card" key={s.title}>
            <h3>{s.title}</h3>
            <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="cert-badge">
        <img src="https://img.shields.io/badge/Azure-AZ--900-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" alt="AZ-900" />
      </div>
    </Section>
  )
}

const expData = [
  {
    date: 'May 2025 – Present',
    title: 'Associate',
    company: 'Tata Consultancy Services (TCS)',
    points: [
      'Working on client-facing IT solutions and support.',
      'Building proficiency in Java, SQL, and Azure cloud services.',
      'Collaborating with cross-functional teams to deliver quality outcomes.',
    ],
  },
  {
    date: '2020 – 2024',
    title: 'B.Tech in Information Technology',
    company: 'Graduated – 2024',
    points: [
      'Completed Bachelor of Technology in Information Technology.',
      'Built a strong foundation in programming, databases, and cloud computing.',
    ],
  },
]

function Experience() {
  return (
    <Section id="experience" title="Experience" className="experience">
      <div className="timeline">
        {expData.map(e => (
          <div className="timeline-item" key={e.title}>
            <div className="timeline-date">{e.date}</div>
            <div className="timeline-content">
              <h3>{e.title}</h3>
              <p className="company">{e.company}</p>
              <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

const projects = [
  {
    title: 'Personal Portfolio Website',
    desc: 'A responsive React portfolio showcasing skills, experience, and projects.',
    tags: ['React', 'Vite', 'CSS'],
  },
  {
    title: 'Azure Cloud Lab',
    desc: 'Hands-on exploration of Azure services including VMs, storage accounts, and virtual networking.',
    tags: ['Azure', 'Cloud'],
  },
  {
    title: 'Java Console Applications',
    desc: 'Various Java console applications demonstrating OOP, file handling, and JDBC connectivity.',
    tags: ['Java', 'JDBC', 'SQL'],
  },
]

function Projects() {
  return (
    <Section id="projects" title="Projects" className="projects">
      <div className="projects-grid">
        {projects.map(p => (
          <div className="project-card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            {p.tags.map(t => <span className="tech-tag" key={t}>{t}</span>)}
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Get In Touch" className="contact">
      <p className="contact-intro">I'm always open to new opportunities and connections. Feel free to reach out!</p>
      <div className="contact-links">
        <a href="mailto:tharunchowhan2001@gmail.com" className="contact-item">
          <span className="contact-icon">&#9993;</span>
          <span>tharunchowhan2001@gmail.com</span>
        </a>
        <a href="https://linkedin.com/in/tharun-mudavath" target="_blank" rel="noopener" className="contact-item">
          <span className="contact-icon">&#128279;</span>
          <span>LinkedIn</span>
        </a>
        <a href="https://github.com/tharun-mudavath" target="_blank" rel="noopener" className="contact-item">
          <span className="contact-icon">&#128187;</span>
          <span>GitHub</span>
        </a>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <p>&copy; 2026 Mudavath Tharun. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(p => (p === 'dark' ? 'light' : 'dark'))

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
