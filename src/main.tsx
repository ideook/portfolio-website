import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Portfolio home">
          Portfolio
        </a>
        <nav aria-label="Primary navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">Personal Portfolio</p>
        <h1 id="hero-title">Build, ship, and showcase meaningful work.</h1>
        <p>
          A clean starter portfolio with the requested navigation structure ready for
          About, Projects, Skills, and Contact content.
        </p>
      </section>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p>Add a short introduction, profile photo, and resume link here.</p>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <p>Highlight featured projects, case studies, and links to live demos.</p>
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <p>List technical skills, tools, and areas of expertise.</p>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>Provide contact methods or add a contact form in a follow-up task.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
