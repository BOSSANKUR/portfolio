/**
 * Dynamic Portfolio Data & Interactive Controller
 * Edit `portfolioData` below to customize your profile, skills, education, and projects.
 */

const portfolioData = {
  profile: {
    name: "Ankur Singh",
    roles: [
      "Full Stack Developer",
      "React & Node.js Engineer",
      "REST API Architect",
      "Problem Solver",
    ],
    contacts: [
      {
        label: "Email",
        value: "krankit285@gmail.com",
        href: "mailto:krankit285@gmail.com",
        copyable: true,
      },
      {
        label: "Phone",
        value: "6207853654",
        href: "tel:+916207853654",
        copyable: true,
      },
      {
        label: "Location",
        value: "Jamalpur, Munger",
        href: null,
        copyable: false,
      },
    ],
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/BOSSANKUR",
        icon: "https://cdn-icons-png.flaticon.com/128/25/25231.png",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/",
        icon: "https://www.svgrepo.com/show/494176/linkedin.svg",
      },
      {
        name: "Instagram",
        url: "https://instagram.com/",
        icon: "https://cdn-icons-png.flaticon.com/128/2111/2111463.png",
      },
    ],
  },

  about: {
    paragraphs: [
      "I am a Full Stack Developer specializing in building end-to-end web applications that are fast, scalable, and thoughtfully designed. On the frontend, I craft responsive, accessible interfaces with React, Angular, and modern JavaScript; on the backend, I architect reliable RESTful APIs and data models with Node.js, Express, MongoDB, and PostgreSQL.",
      "I focus on writing clean, maintainable code and delivering seamless user experiences—from database schema design and authentication to containerized deployment with Docker and Git. Currently pursuing my BCA, I continuously sharpen my skills in system design, performance optimization, and modern DevOps workflows.",
    ],
    stats: [
      { value: "10+", label: "Projects Built" },
      { value: "11+", label: "Tech Stack" },
      { value: "2027", label: "BCA Graduating" },
    ],
  },

  skills: [
    { name: "HTML5", category: "Frontend", icon: "https://simpleicons.org/icons/html5.svg", docsUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS3", category: "Frontend", icon: "https://simpleicons.org/icons/css.svg", docsUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "JavaScript", category: "Frontend", icon: "https://simpleicons.org/icons/javascript.svg", docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "React", category: "Frontend", icon: "https://simpleicons.org/icons/react.svg", docsUrl: "https://react.dev/" },
    { name: "Angular", category: "Frontend", icon: "https://simpleicons.org/icons/angular.svg", docsUrl: "https://angular.dev/" },
    { name: "Node.js", category: "Backend", icon: "https://simpleicons.org/icons/nodedotjs.svg", docsUrl: "https://nodejs.org/en/docs" },
    { name: "Express.js", category: "Backend", icon: "https://simpleicons.org/icons/express.svg", docsUrl: "https://expressjs.com/" },
    { name: "MongoDB", category: "Database & Tools", icon: "https://simpleicons.org/icons/mongodb.svg", docsUrl: "https://www.mongodb.com/docs/" },
    { name: "PostgreSQL", category: "Database & Tools", icon: "https://simpleicons.org/icons/postgresql.svg", docsUrl: "https://www.postgresql.org/docs/" },
    { name: "Git", category: "Database & Tools", icon: "https://simpleicons.org/icons/git.svg", docsUrl: "https://git-scm.com/doc" },
    { name: "Docker", category: "Database & Tools", icon: "https://simpleicons.org/icons/docker.svg", docsUrl: "https://docs.docker.com/" },
  ],

  education: [
    {
      year: "2024 – 2027",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Shivalik University, Dehradun",
      description:
        "Coursework in Data Structures & Algorithms, Database Management Systems, Full-Stack Web Engineering, Operating Systems, and Computer Networks, complemented by hands-on software projects.",
    },
  ],

  projects: [
    {
      id: "civic-issue-reporter",
      title: "Civic Issue Reporter",
      category: "Frontend",
      shortDesc:
        "Interactive civic incident feed & KPI dashboard with Leaflet.js map, GPS pin-drop, and admin triage.",
      fullDesc:
        "A responsive civic issue reporting web app featuring a live KPI summary dashboard, interactive Leaflet.js map with status-colored markers and pin-drop picker, GPS location support, photo upload preview, community upvoting, priority sorting, and a Responder/Admin mode for status triage (Reported, In Progress, Resolved) with CSV export.",
      image:
        "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80",
      tech: ["HTML5", "CSS3", "JavaScript", "Leaflet.js"],
      liveUrl: "#",
      repoUrl: "https://github.com/BOSSANKUR/civic-issue-reporter",
    },
    {
      id: "ecommerce-mern",
      title: "Full Stack E-Commerce Platform",
      category: "Full Stack",
      shortDesc: "Complete online store with JWT auth, product search, cart, and order management.",
      fullDesc:
        "A production-style MERN stack e-commerce platform featuring user authentication with JWT, role-based admin dashboard, dynamic product filtering, persistent shopping cart, and RESTful order processing.",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "#",
      repoUrl: "https://github.com/",
    },
    {
      id: "task-manager-api",
      title: "TaskFlow Collaborative API & App",
      category: "Full Stack",
      shortDesc: "Real-time task board with team workspaces, status tracking, and REST API.",
      fullDesc:
        "A full-stack productivity app built with React and Express/PostgreSQL. Supports workspace creation, drag-and-drop status updates, priority filtering, and secure user sessions.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      tech: ["React", "Express", "PostgreSQL", "JWT"],
      liveUrl: "#",
      repoUrl: "https://github.com/",
    },
    {
      id: "dev-auth-service",
      title: "AuthGuard Microservice",
      category: "Backend",
      shortDesc: "Reusable authentication & rate-limiting backend service with OAuth2 & JWT.",
      fullDesc:
        "A standalone Node.js authentication microservice implementing access/refresh token rotation, password hashing with bcrypt, request rate-limiting, and Swagger API documentation.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tech: ["Node.js", "Express", "MongoDB", "Docker"],
      liveUrl: "#",
      repoUrl: "https://github.com/",
    },
    {
      id: "portfolio-ui",
      title: "Interactive Developer Dashboard",
      category: "Frontend",
      shortDesc: "Responsive analytics and GitHub activity dashboard with modern CSS Grid.",
      fullDesc:
        "A fast, responsive frontend dashboard featuring dynamic data filtering, theme-consistent dark UI, accessible modals, and smooth micro-interactions.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "#",
      repoUrl: "https://github.com/",
    },
  ],
};

/* ---------- Utility: Toast Notification ---------- */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ---------- Typing Effect for Role Badge ---------- */
function initRoleTyper(roles) {
  const el = document.getElementById("typed-role");
  if (!el || !roles.length) return;

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  }

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 1800);
}

/* ---------- Render Sidebar Contacts & Socials ---------- */
function renderSidebar() {
  const contactsContainer = document.getElementById("contacts-container");
  if (contactsContainer) {
    contactsContainer.innerHTML = "";
    portfolioData.profile.contacts.forEach((item) => {
      const wrapper = document.createElement("div");
      wrapper.className = "contact-item";

      const title = document.createElement("h3");
      title.textContent = item.label;
      wrapper.appendChild(title);

      const row = document.createElement("div");
      row.className = "contact-row";

      if (item.href) {
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.value;
        row.appendChild(link);
      } else {
        const p = document.createElement("p");
        p.textContent = item.value;
        row.appendChild(p);
      }

      if (item.copyable) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "copy-btn";
        copyBtn.title = `Copy ${item.label}`;
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", () => {
          navigator.clipboard?.writeText(item.value).then(
            () => showToast(`${item.label} copied to clipboard!`),
            () => showToast(`${item.label}: ${item.value}`)
          );
        });
        row.appendChild(copyBtn);
      }

      wrapper.appendChild(row);
      contactsContainer.appendChild(wrapper);
    });
  }

  const socialContainer = document.getElementById("social-container");
  if (socialContainer) {
    socialContainer.innerHTML = "";
    portfolioData.profile.socials.forEach((soc) => {
      const a = document.createElement("a");
      a.href = soc.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = soc.name;

      const img = document.createElement("img");
      img.src = soc.icon;
      img.alt = soc.name;
      a.appendChild(img);
      socialContainer.appendChild(a);
    });
  }
}

/* ---------- Render About & Stats ---------- */
function renderAbout() {
  const aboutEl = document.getElementById("about-content");
  if (aboutEl) {
    aboutEl.innerHTML = "";
    portfolioData.about.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      aboutEl.appendChild(p);
    });
  }

  const statsEl = document.getElementById("stats-container");
  if (statsEl) {
    statsEl.innerHTML = "";
    portfolioData.about.stats.forEach((stat) => {
      const card = document.createElement("div");
      card.className = "stat-card";

      const val = document.createElement("span");
      val.className = "stat-value";
      val.textContent = stat.value;

      const lbl = document.createElement("span");
      lbl.className = "stat-label";
      lbl.textContent = stat.label;

      card.append(val, lbl);
      statsEl.appendChild(card);
    });
  }
}

/* ---------- Render Skills with Category Filter ---------- */
let activeSkillCategory = "All";

function renderSkills() {
  const filtersEl = document.getElementById("skill-filters");
  const gridEl = document.getElementById("skills-grid");
  if (!filtersEl || !gridEl) return;

  const categories = ["All", ...new Set(portfolioData.skills.map((s) => s.category))];
  filtersEl.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${cat === activeSkillCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeSkillCategory = cat;
      renderSkills();
    });
    filtersEl.appendChild(btn);
  });

  const filtered =
    activeSkillCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeSkillCategory);

  gridEl.innerHTML = "";
  filtered.forEach((skill) => {
    const item = document.createElement("a");
    item.className = "item fade-in";
    item.href = skill.docsUrl;
    item.target = "_blank";
    item.rel = "noopener noreferrer";
    item.title = `Open ${skill.name} documentation`;

    const img = document.createElement("img");
    img.src = skill.icon;
    img.alt = skill.name;

    const h3 = document.createElement("h3");
    h3.textContent = skill.name;

    const hint = document.createElement("span");
    hint.className = "skill-docs-hint";
    hint.textContent = "Docs ↗";

    item.append(img, h3, hint);
    gridEl.appendChild(item);
  });
}

/* ---------- Render Education ---------- */
function renderEducation() {
  const container = document.getElementById("education-list");
  if (!container) return;

  container.innerHTML = "";
  portfolioData.education.forEach((edu) => {
    const item = document.createElement("div");
    item.className = "bca";

    const year = document.createElement("p");
    year.className = "year";
    year.textContent = edu.year;

    const degree = document.createElement("h3");
    degree.textContent = edu.degree;

    const inst = document.createElement("p");
    inst.className = "collg";
    inst.textContent = edu.institution;

    const aim = document.createElement("p");
    aim.className = "aim";
    aim.textContent = edu.description;

    const line = document.createElement("div");
    line.className = "linen";

    item.append(year, degree, inst, aim, line);
    container.appendChild(item);
  });
}

/* ---------- Render Portfolio Projects & Modal ---------- */
let activeProjectCategory = "All";

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  document.getElementById("modal-img").src = project.image;
  document.getElementById("modal-img").alt = project.title;
  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.fullDesc;

  const techEl = document.getElementById("modal-tech");
  techEl.innerHTML = "";
  project.tech.forEach((t) => {
    const span = document.createElement("span");
    span.className = "tech-tag";
    span.textContent = t;
    techEl.appendChild(span);
  });

  const actionsEl = document.getElementById("modal-actions");
  actionsEl.innerHTML = "";

  if (project.liveUrl && project.liveUrl !== "#") {
    const liveLink = document.createElement("a");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.className = "btn-primary";
    liveLink.textContent = "Live Demo";
    actionsEl.appendChild(liveLink);
  }

  if (project.repoUrl) {
    const repoLink = document.createElement("a");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "btn-secondary";
    repoLink.textContent = "Source Code";
    actionsEl.appendChild(repoLink);
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderProjects() {
  const filtersEl = document.getElementById("project-filters");
  const gridEl = document.getElementById("projects-grid");
  if (!filtersEl || !gridEl) return;

  const categories = ["All", ...new Set(portfolioData.projects.map((p) => p.category))];
  filtersEl.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${cat === activeProjectCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeProjectCategory = cat;
      renderProjects();
    });
    filtersEl.appendChild(btn);
  });

  const filtered =
    activeProjectCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeProjectCategory);

  gridEl.innerHTML = "";
  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "itemsss fade-in";
    card.tabIndex = 0;
    card.addEventListener("click", () => openProjectModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project);
      }
    });

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;

    const body = document.createElement("div");
    body.className = "project-body";

    const catBadge = document.createElement("div");
    catBadge.className = "project-cat";
    catBadge.textContent = project.category;

    const h3 = document.createElement("h3");
    h3.textContent = project.title;

    const p = document.createElement("p");
    p.textContent = project.shortDesc;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.tech.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = t;
      tags.appendChild(span);
    });

    body.append(catBadge, h3, p, tags);
    card.append(img, body);
    gridEl.appendChild(card);
  });
}

/* ---------- Navigation Scroll Spy ---------- */
function initScrollSpy() {
  const links = document.querySelectorAll("#main-nav .nav-link");
  const sections = document.querySelectorAll(".main-content section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ---------- Contact Form Handler ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all fields.");
      return;
    }

    showToast(`Thanks ${name}! Your message has been received.`);
    form.reset();
  });
}

/* ---------- Scroll Reveal Animations ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(".main-content section, .sidebar");
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Initialize Everything ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderAbout();
  renderSkills();
  renderEducation();
  renderProjects();
  initRoleTyper(portfolioData.profile.roles);
  initScrollSpy();
  initScrollReveal();
  initContactForm();

  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
});
