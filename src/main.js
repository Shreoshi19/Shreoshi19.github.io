import './style.css'

const portfolioData = {
  name: "Shreoshi",
  title: "Full Stack Developer",
  tagline: "Building scalable web applications with modern technologies",
  about: `I'm a passionate full stack developer with experience building production-grade applications. I specialize in JavaScript/TypeScript ecosystems, modern frameworks, and cloud-native architectures. When I'm not coding, I enjoy contributing to open source and exploring new technologies.`,
  skills: [
    { category: "Frontend", items: ["React", "Vue.js", "TypeScript", "Next.js", "Tailwind CSS", "Vite"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "GraphQL"] },
    { category: "DevOps", items: ["Docker", "GitHub Actions", "AWS", "Vercel", "Nginx", "Linux"] },
    { category: "Tools", items: ["Git", "VS Code", "Jest", "Cypress", "ESLint", "Prettier"] }
  ],
  projects: [
    {
      name: "TaskFlow",
      description: "A collaborative task management app with real-time updates, drag-and-drop boards, and team workspaces.",
      tech: ["React", "Node.js", "Socket.io", "PostgreSQL", "Tailwind"],
      link: "https://github.com/Shreoshi/taskflow",
      demo: "https://taskflow.demo.com"
    },
    {
      name: "DevMetrics",
      description: "Developer productivity dashboard integrating with GitHub, Jira, and CI/CD pipelines for actionable insights.",
      tech: ["Vue.js", "Express", "TypeScript", "MongoDB", "Docker"],
      link: "https://github.com/Shreoshi/devmetrics",
      demo: "https://devmetrics.demo.com"
    },
    {
      name: "CodeSnippet Vault",
      description: "A VS Code extension for managing and sharing code snippets across teams with version control.",
      tech: ["TypeScript", "VS Code API", "Electron", "SQLite"],
      link: "https://github.com/Shreoshi/codesnippet-vault",
      demo: null
    },
    {
      name: "API Gateway",
      description: "Lightweight API gateway with rate limiting, auth, and request/response transformation plugins.",
      tech: ["Go", "Redis", "Docker", "OpenAPI", "Prometheus"],
      link: "https://github.com/Shreoshi/api-gateway",
      demo: null
    }
  ],
  experience: [
    {
      role: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      period: "2022 - Present",
      highlights: [
        "Led migration from monolith to microservices, reducing deployment time by 70%",
        "Architected real-time collaboration features serving 100k+ daily active users",
        "Mentored 5 junior developers and established code review standards"
      ]
    },
    {
      role: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      highlights: [
        "Built and maintained customer-facing SaaS platform using React/Node.js",
        "Implemented CI/CD pipelines reducing release cycle from weeks to days",
        "Optimized database queries improving API response times by 40%"
      ]
    },
    {
      role: "Junior Developer",
      company: "Digital Agency",
      period: "2019 - 2020",
      highlights: [
        "Developed responsive websites and web applications for diverse clients",
        "Collaborated with designers to implement pixel-perfect UIs",
        "Learned modern JavaScript frameworks and testing practices"
      ]
    }
  ],
  contact: {
    email: "shreoshi@example.com",
    github: "https://github.com/Shreoshi",
    linkedin: "https://linkedin.com/in/shreoshi",
    twitter: "https://twitter.com/shreoshi_dev"
  }
}

function createNav() {
  return `
    <nav class="nav" role="navigation" aria-label="Main navigation">
      <div class="nav-container">
        <a href="#" class="nav-logo" aria-label="Go to top">Shreoshi</a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Toggle navigation menu">
          <span class="hamburger"></span>
        </button>
        <ul id="nav-menu" class="nav-menu">
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#skills" class="nav-link">Skills</a></li>
          <li><a href="#projects" class="nav-link">Projects</a></li>
          <li><a href="#experience" class="nav-link">Experience</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
      </div>
    </nav>
  `
}

function createHero() {
  return `
    <section id="home" class="hero" aria-labelledby="hero-title">
      <div class="hero-container">
        <div class="hero-content">
          <p class="hero-greeting">Hi, I'm</p>
          <h1 id="hero-title" class="hero-name">${portfolioData.name}</h1>
          <h2 class="hero-title">${portfolioData.title}</h2>
          <p class="hero-tagline">${portfolioData.tagline}</p>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">View Work</a>
            <a href="#contact" class="btn btn-secondary">Get In Touch</a>
          </div>
          <div class="hero-social">
            <a href="${portfolioData.contact.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="${portfolioData.contact.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="${portfolioData.contact.twitter}" target="_blank" rel="noopener noreferrer" aria-label="Twitter" class="social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.69L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="code-window">
            <div class="code-header">
              <div class="code-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
            <pre class="code-content"><code><span class="keyword">const</span> developer = <span class="brace">{</span>
  <span class="property">name</span>: <span class="string">"Shreoshi"</span>,
  <span class="property">role</span>: <span class="string">"Full Stack Developer"</span>,
  <span class="property">stack</span>: [<span class="string">"React"</span>, <span class="string">"Node.js"</span>, <span class="string">"TypeScript"</span>, <span class="string">"PostgreSQL"</span>],
  <span class="property">build</span>: <span class="function">()</span> => <span class="string">"amazing things"</span>
<span class="brace">}</span></code></pre>
          </div>
        </div>
      </div>
    </section>
  `
}

function createAbout() {
  return `
    <section id="about" class="section about" aria-labelledby="about-title">
      <div class="container">
        <header class="section-header">
          <h2 id="about-title" class="section-title">About Me</h2>
          <div class="section-divider"></div>
        </header>
        <div class="about-content">
          <p class="about-text">${portfolioData.about}</p>
          <div class="about-stats">
            <div class="stat">
              <span class="stat-number">5+</span>
              <span class="stat-label">Years Experience</span>
            </div>
            <div class="stat">
              <span class="stat-number">20+</span>
              <span class="stat-label">Projects Completed</span>
            </div>
            <div class="stat">
              <span class="stat-number">10+</span>
              <span class="stat-label">Technologies</span>
            </div>
            <div class="stat">
              <span class="stat-number">∞</span>
              <span class="stat-label">Curiosity</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}

function createSkills() {
  return `
    <section id="skills" class="section skills" aria-labelledby="skills-title">
      <div class="container">
        <header class="section-header">
          <h2 id="skills-title" class="section-title">Skills</h2>
          <div class="section-divider"></div>
        </header>
        <div class="skills-grid">
          ${portfolioData.skills.map(category => `
            <div class="skill-category">
              <h3 class="skill-category-title">${category.category}</h3>
              <ul class="skill-list">
                ${category.items.map(skill => `<li class="skill-item">${skill}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function createProjects() {
  return `
    <section id="projects" class="section projects" aria-labelledby="projects-title">
      <div class="container">
        <header class="section-header">
          <h2 id="projects-title" class="section-title">Featured Projects</h2>
          <div class="section-divider"></div>
        </header>
        <div class="projects-grid">
          ${portfolioData.projects.map(project => `
            <article class="project-card">
              <div class="project-header">
                <h3 class="project-name">${project.name}</h3>
              </div>
              <p class="project-description">${project.description}</p>
              <div class="project-tech">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
              <div class="project-links">
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  Code
                </a>
                ${project.demo ? `
                  <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    Demo
                  </a>
                ` : ''}
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function createExperience() {
  return `
    <section id="experience" class="section experience" aria-labelledby="experience-title">
      <div class="container">
        <header class="section-header">
          <h2 id="experience-title" class="section-title">Experience</h2>
          <div class="section-divider"></div>
        </header>
        <div class="timeline">
          ${portfolioData.experience.map((job, index) => `
            <article class="timeline-item" style="--delay: ${index * 100}ms">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-header">
                  <h3 class="timeline-role">${job.role}</h3>
                  <span class="timeline-period">${job.period}</span>
                </div>
                <p class="timeline-company">${job.company}</p>
                <ul class="timeline-highlights">
                  ${job.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function createContact() {
  return `
    <section id="contact" class="section contact" aria-labelledby="contact-title">
      <div class="container">
        <header class="section-header">
          <h2 id="contact-title" class="section-title">Get In Touch</h2>
          <div class="section-divider"></div>
        </header>
        <div class="contact-content">
          <p class="contact-text">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
          <div class="contact-links">
            <a href="mailto:${portfolioData.contact.email}" class="contact-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>${portfolioData.contact.email}</span>
            </a>
            <a href="${portfolioData.contact.github}" target="_blank" rel="noopener noreferrer" class="contact-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              <span>GitHub</span>
            </a>
            <a href="${portfolioData.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `
}

function createFooter() {
  return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <p class="footer-text">&copy; ${new Date().getFullYear()} ${portfolioData.name}. Built with vanilla JS & CSS.</p>
      </div>
    </footer>
  `
}

document.querySelector('#app').innerHTML = `
  ${createNav()}
  <main>
    ${createHero()}
    ${createAbout()}
    ${createSkills()}
    ${createProjects()}
    ${createExperience()}
    ${createContact()}
  </main>
  ${createFooter()}
`

// Navigation functionality
const navToggle = document.querySelector('.nav-toggle')
const navMenu = document.querySelector('.nav-menu')
const navLinks = document.querySelectorAll('.nav-link')

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true'
  navToggle.setAttribute('aria-expanded', !expanded)
  navMenu?.classList.toggle('active')
})

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu?.classList.remove('active')
    navToggle?.setAttribute('aria-expanded', 'false')
  })
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
}, observerOptions)

document.querySelectorAll('.section, .project-card, .skill-category, .timeline-item, .stat').forEach(el => {
  observer.observe(el)
})

// Navbar scroll effect
let lastScroll = 0
const nav = document.querySelector('.nav')

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset
  if (currentScroll > 100) {
    nav?.classList.add('scrolled')
  } else {
    nav?.classList.remove('scrolled')
  }
  lastScroll = currentScroll
})

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]')
window.addEventListener('scroll', () => {
  let current = ''
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute('id')
    }
  })
  navLinks.forEach(link => {
    link.classList.remove('active')
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active')
    }
  })
})