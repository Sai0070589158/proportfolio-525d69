import React, { useState, useEffect, useCallback } from 'react';
import { Home as HomeIcon, User as UserIcon, Folder as FolderIcon, Mail as MailIcon, Sun as SunIcon, Moon as MoonIcon, Menu as MenuIcon, X as XIcon } from 'lucide-react';

const routes = {
  '/': 'HomePage',
  '/about': 'AboutPage',
  '/projects': 'ProjectsPage',
  '/contact': 'ContactPage'
};

function NavLink({ to, icon: Icon, label }) {
  const handleClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    const navEvent = new PopStateEvent('popstate');
    window.dispatchEvent(navEvent);
  };
  return (
    <a href={to} onClick={handleClick} className="nav-link" aria-label={label}>
      <Icon size={20} />
      <span>{label}</span>
    </a>
  );
}

function Header({ toggleTheme, dark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((o) => !o);
  return (
    <header className="header">
      <div className="logo">ProPortfolio</div>
      <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation" aria-expanded={menuOpen}>
        <NavLink to="/" icon={HomeIcon} label="Home" />
        <NavLink to="/about" icon={UserIcon} label="About" />
        <NavLink to="/projects" icon={FolderIcon} label="Projects" />
        <NavLink to="/contact" icon={MailIcon} label="Contact" />
      </nav>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
        {dark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
      </button>
      <button className="menu-btn" onClick={toggleMenu} aria-controls="navigation" aria-expanded={menuOpen}>
        {menuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
      </button>
    </header>
  );
}

function HomePage() {
  return (
    <main className="page home">
      <section className="hero" id="hero">
        <h1>Hi, I’m Alex Doe</h1>
        <p>Building modern digital experiences with passion.</p>
        <a href="#contact" className="cta-btn">Get in Touch</a>
      </section>
      <section className="about-overview" id="about">
        <h2>About Me</h2>
        <p>Passionate about turning ideas into reality with modern web technologies.</p>
      </section>
      <section className="skills" id="skills">
        <h2>Skills</h2>
        <ul className="skill-list">
          <li>React • Node • TypeScript</li>
          <li>UI/UX Design • CSS‑in‑JS</li>
          <li>Testing • CI/CD</li>
        </ul>
      </section>
      <section className="projects" id="projects">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          <div className="project-card" tabIndex="0">
            <h3>Portfolio Site</h3>
            <p>React + Vite personal showcase.</p>
          </div>
          <div className="project-card" tabIndex="0">
            <h3>E‑commerce App</h3>
            <p>Full‑stack solution with Stripe mock.</p>
          </div>
        </div>
      </section>
      <section className="contact-cta" id="contact">
        <h2>Let’s work together</h2>
        <a href="/contact" className="cta-btn">Contact Me</a>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="page about">
      <section className="full-bio">
        <h1>About Alex</h1>
        <p>With 5+ years in web development, I specialize in building scalable applications.</p>
      </section>
      <section className="timeline">
        <h2>Experience</h2>
        <ul>
          <li><strong>2022‑Present:</strong> Senior Engineer at TechCo</li>
          <li><strong>2020‑2022:</strong> Front‑end Developer at WebWorks</li>
        </ul>
      </section>
      <section className="education">
        <h2>Education</h2>
        <p>B.Sc. Computer Science, University X</p>
      </section>
    </main>
  );
}

function ProjectsPage() {
  const [modal, setModal] = useState(null);
  const openModal = (title) => setModal(title);
  const closeModal = () => setModal(null);
  return (
    <main className="page projects">
      <h1>Projects</h1>
      <div className="project-grid">
        {['Portfolio Site', 'E‑commerce App', 'Chat App'].map((title) => (
          <div key={title} className="project-card" tabIndex="0" onClick={() => openModal(title)}>
            <h3>{title}</h3>
            <p>Brief description of {title.toLowerCase()}.</p>
          </div>
        ))}
      </div>
      {modal && (
        <div className="modal" role="dialog" aria-modal="true" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close">✕</button>
            <h2>{modal}</h2>
            <p>Detailed information about the project.</p>
          </div>
        </div>
      )}
    </main>
  );
}

function ContactPage() {
  const [status, setStatus] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
  };
  return (
    <main className="page contact">
      <h1>Contact Me</h1>
      {status === 'success' ? (
        <p className="success-msg">Thank you! Your message has been sent.</p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>
          <button type="submit" className="cta-btn">Send</button>
        </form>
      )}
    </main>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [dark, setDark] = useState(false);

  const updatePath = useCallback(() => setPath(window.location.pathname), []);

  useEffect(() => {
    window.addEventListener('popstate', updatePath);
    return () => window.removeEventListener('popstate', updatePath);
  }, [updatePath]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  const toggleTheme = () => setDark((d) => !d);

  const ComponentMap = {
    HomePage,
    AboutPage,
    ProjectsPage,
    ContactPage
  };

  const pageKey = routes[path] || 'HomePage';
  const PageComponent = ComponentMap[pageKey];

  return (
    <div className="app">
      <Header toggleTheme={toggleTheme} dark={dark} />
      <PageComponent />
      <footer className="footer">© {new Date().getFullYear()} Alex Doe. All rights reserved.</footer>
    </div>
  );
}

export default App;