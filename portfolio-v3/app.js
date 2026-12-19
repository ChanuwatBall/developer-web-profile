(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const html = htm.bind(React.createElement);
  const { IMAGES, CONTACT, SKILLS, GPS, PROJECTS } = window;

  const NAV = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["architecture", "Architecture"], ["workflow", "Workflow"], ["experience", "Experience"], ["contact", "Contact"]];

  const go = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    try { history.replaceState(null, "", "#" + id); } catch (_) {}
  };

  const ICONS = {
    image: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.5 9.5h.01",
    diagram: "M3 4h7v5H3zM14 15h7v5h-7zM14 4h7v5h-7zM10 6.5h4M6.5 9v8.5H14",
    phone: "M7 3h10v18H7zM11 18h2",
    pin: "M12 21s-6-5.6-6-11a6 6 0 1 1 12 0c0 5.4-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"
  };
  const Icon = ({ name }) => html`<svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d=${ICONS[name] || ICONS.image}/></svg>`;

  const isTodo = (s) => typeof s === "string" && s.startsWith("TODO");
  function Text({ value }) {
    if (typeof value !== "string") return value;
    const i = value.indexOf("TODO:");
    if (i < 0) return value;
    return html`<${React.Fragment}>${value.slice(0, i)}<span className="todo"><b>TODO</b> ${value.slice(i + 5).trim()}</span><//>`;
  }

  function Picture({ id, className = "", onOpen }) {
    const img = IMAGES[id];
    const inner = img.src
      ? html`<img src=${img.src} alt=${img.label}/>`
      : html`<span className="ph"><${Icon} name=${img.icon}/><span className="ph-label">${img.label}</span><span className="ph-note">Replace with actual image</span></span>`;
    /* Fill the frame around a real image with the image's own backdrop colour (override with bg in content.js). */
    const fill = img.src ? { background: img.bg || (img.src.endsWith(".svg") ? "#f5f5f5" : "#ffffff"), borderStyle: "solid" } : undefined;
    return html`<figure className=${"shot " + className}>
      ${onOpen
        ? html`<button type="button" className="shot-frame" style=${fill} onClick=${onOpen} aria-label=${"Enlarge: " + img.label}>${inner}</button>`
        : html`<div className="shot-frame" style=${fill}>${inner}</div>`}
      ${img.src && html`<figcaption>${img.label}</figcaption>`}
    </figure>`;
  }

  function Lightbox({ ids, index, setIndex }) {
    const ref = useRef(null);
    const open = index !== null;
    useEffect(() => {
      const d = ref.current;
      if (open && !d.open) d.showModal();
      if (!open && d.open) d.close();
    }, [open]);
    const step = (n) => setIndex((i) => (i + n + ids.length) % ids.length);
    return html`<dialog ref=${ref} className="lightbox" aria-label="Image viewer" onClose=${() => setIndex(null)}
      onClick=${(e) => e.target === ref.current && setIndex(null)}
      onKeyDown=${(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
      ${open && html`<div className="lightbox-body">
        <${Picture} id=${ids[index]}/>
        <div className="lightbox-bar">
          <button type="button" className="btn small" onClick=${() => step(-1)}>Previous</button>
          <span>${index + 1} of ${ids.length}: ${IMAGES[ids[index]].label}</span>
          <button type="button" className="btn small" onClick=${() => step(1)}>Next</button>
          <button type="button" className="btn small" onClick=${() => setIndex(null)}>Close</button>
        </div>
      </div>`}
    </dialog>`;
  }

  function Gallery({ ids }) {
    const track = useRef(null);
    const [index, setIndex] = useState(null);
    const slide = (n) => {
      const t = track.current;
      t.scrollBy({ left: n * (t.firstElementChild.offsetWidth + 16), behavior: "smooth" });
    };
    return html`<div className="gallery">
      <div className="gallery-head">
        <h4>Screenshots and visuals</h4>
        <div><button type="button" className="btn small" onClick=${() => slide(-1)}>Previous</button> <button type="button" className="btn small" onClick=${() => slide(1)}>Next</button></div>
      </div>
      <div className="track" ref=${track} tabIndex="0" aria-label="Project gallery">
        ${ids.map((id, i) => html`<${Picture} key=${id} id=${id} onOpen=${() => setIndex(i)}/>`)}
      </div>
      <${Lightbox} ids=${ids} index=${index} setIndex=${setIndex}/>
    </div>`;
  }

  const List = ({ items }) => html`<ul className="list">${items.map((t) => html`<li key=${t} className=${isTodo(t) ? "is-todo" : ""}><${Text} value=${t}/></li>`)}</ul>`;
  const Tags = ({ items }) => html`<ul className="tags">${items.map((t) => html`<li key=${t} className=${isTodo(t) ? "tag todo" : "tag"}>${isTodo(t) ? t.replace("TODO:", "TODO") : t}</li>`)}</ul>`;

  function CaseStudy({ p, children }) {
    return html`<div className="case">
      <div className="case-grid two">
        <div><h4>Project overview</h4><p>${p.overview}</p></div>
        <div><h4>Business purpose</h4><p>${p.purpose}</p></div>
      </div>
      ${children}
      <div className="case-grid two">
        <div><h4>Key features</h4><${List} items=${p.features}/></div>
        <div><h4>My responsibilities</h4><${List} items=${p.responsibilities}/></div>
      </div>
      <div className="case-grid two">
        <div><h4>Technical stack</h4><${Tags} items=${p.stack}/></div>
        <div><h4>System architecture</h4><p><${Text} value=${p.architecture}/></p></div>
      </div>
      ${p.diagrams && html`<div className="diagrams">${p.diagrams.map((id) => html`<div key=${id}><h4>${IMAGES[id].label}</h4><${DiagramSlot} id=${id}/></div>`)}</div>`}
      <${Gallery} ids=${p.gallery}/>
      <div className="case-grid two">
        <div><h4>Challenges and solutions</h4><dl className="challenges">${p.challenges.map(([c, s]) => html`<div key=${c}><dt>${c}</dt><dd><${Text} value=${s}/></dd></div>`)}</dl></div>
        <div><h4>Results and business impact</h4><${List} items=${p.results}/></div>
      </div>
    </div>`;
  }

  function DiagramSlot({ id }) {
    const [index, setIndex] = useState(null);
    return html`<${React.Fragment}><${Picture} id=${id} className="big" onOpen=${() => setIndex(0)}/><${Lightbox} ids=${[id]} index=${index} setIndex=${setIndex}/><//>`;
  }

  /* Fleet field: points light up as they "report" across a looping minute. Illustrative only. */
  function FleetField() {
    const ref = useRef(null);
    useEffect(() => {
      const c = ref.current, ctx = c.getContext("2d");
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let pts = [], w = 0, h = 0, raf = 0, visible = true;
      let seed = 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const size = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seed = 7;
        pts = Array.from({ length: Math.round(w * h / 4200) }, () => ({ x: rand() * w, y: rand() * h, t: rand() * 12 }));
        draw(3);
      };
      const draw = (now) => {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          const age = (now - p.t + 12) % 12;
          const hot = age < 1.4 ? 1 - age / 1.4 : 0;
          ctx.fillStyle = "rgba(63,208,232," + (0.16 + hot * 0.7) + ")";
          ctx.beginPath(); ctx.arc(p.x, p.y, 1.1 + hot, 0, 7); ctx.fill();
          if (hot) { ctx.strokeStyle = "rgba(63,208,232," + hot * 0.35 + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, 2 + (1 - hot) * 11, 0, 7); ctx.stroke(); }
        }
      };
      const loop = (ms) => { if (visible) draw(ms / 1000); raf = requestAnimationFrame(loop); };
      const ro = new ResizeObserver(size); ro.observe(c);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(c);
      size();
      if (!calm) raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
    }, []);
    return html`<canvas ref=${ref} className="field" aria-hidden="true"/>`;
  }

  function Header() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    useEffect(() => {
      const onScroll = () => {
        let cur = "";
        for (const [id] of NAV) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 140) cur = id; }
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
        setActive(cur);
      };
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      addEventListener("scroll", onScroll, { passive: true }); addEventListener("keydown", onKey); onScroll();
      return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
    }, []);
    const link = (id) => (e) => { setOpen(false); go(id)(e); };
    return html`<header className="top"><div className="wrap bar">
      <a href="#home" className="brand" onClick=${link("home")}><span className="mark" aria-hidden="true"/>Chanuwat Thongbut</a>
      <button type="button" className="menu-btn" aria-expanded=${open} aria-controls="nav" onClick=${() => setOpen(!open)}>${open ? "Close" : "Menu"}</button>
      <nav id="nav" className=${open ? "open" : ""} aria-label="Main">
        ${NAV.map(([id, label]) => html`<a key=${id} href=${"#" + id} className=${active === id ? "active" : ""} onClick=${link(id)}>${label}</a>`)}
      </nav>
    </div></header>`;
  }

  const Section = ({ id, title, intro, children }) => html`<section id=${id}><div className="wrap">
    <div className="head"><h2>${title}</h2>${intro && html`<p>${intro}</p>`}</div>${children}</div></section>`;

  const HERO_SKILLS = [
    ["React", "react/react-original", "c1"],
    ["Spring Boot", "spring/spring-original", "c2"],
    ["NestJS", "nestjs/nestjs-original", "c3"],
    ["MongoDB", "mongodb/mongodb-original", "c4"],
    ["Docker", "docker/docker-original", "c5"],
    ["Kubernetes", "kubernetes/kubernetes-plain", "c6"]
  ];

  const Hero = () => html`<section id="home" className="hero"><${FleetField}/><div className="wrap">
    <div className="hero-grid">
      <div>
        <h1>Chanuwat Thongbut</h1>
        <p className="role">Senior Full-stack Developer</p>
        <p className="lead">I design, build, deploy and maintain business applications and GPS tracking systems, from requirements through production support.</p>
        <div className="actions">
          <a className="btn primary" href="#projects" onClick=${go("projects")}>View Projects</a>
          <a className="btn" href="#contact" onClick=${go("contact")}>Contact Me</a>
        </div>
      </div>
      <div className="cover">
        <div className="orbit" aria-hidden="true"><i/><i/></div>
        <img className="portrait" src="images/me-transparent.png" alt="Chanuwat Thongbut"/>
        ${HERO_SKILLS.map(([name, icon, pos]) => html`<span key=${name} className=${"chip " + pos}><img src=${"https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/" + icon + ".svg"} alt="" width="22" height="22"/>${name}</span>`)}
      </div>
    </div>
    <dl className="facts">
      <div><dt>Experience</dt><dd>About 8 years</dd></div>
      <div><dt>Frontend</dt><dd>React, Vue.js</dd></div>
      <div><dt>Backend</dt><dd>Java, Spring Boot, NestJS</dd></div>
      <div><dt>Data</dt><dd>MariaDB, MySQL, MongoDB</dd></div>
      <div><dt>Infrastructure</dt><dd>Linux, Docker, Kubernetes</dd></div>
    </dl>
  </div></section>`;

  const About = () => html`<${Section} id="about" title="About me">
    <div className="about">
      <div className="prose">
        <h3>Professional summary</h3>
        <p>I am a full-stack developer experienced in designing, developing, integrating, deploying and maintaining business applications and GPS tracking systems. My work covers frontend development, backend services, database management, mobile applications, REST API integration and deployment infrastructure.</p>
        <p>I can take ownership of a software project independently, from requirements analysis and system design through development, deployment and ongoing maintenance.</p>
        <h3>Career background</h3>
        <p>I have about 8 years of experience in software development. Since November 2019 I have worked at Andaman Tracking Co., Ltd. in Phuket as a Programmer / Full-stack Developer, on GPS tracking services, internal business software and integrations with external systems.</p>
        <p>Before that I studied Business Computer at Phuket Rajabhat University (graduated 2019, GPA 3.45), and worked as a web designer and as a computer technician intern in Phuket.</p>
      </div>
      <div className="principles">
        <div><h3>Engineering mindset</h3><p>I treat an application as one system. A slow screen may start in a query, an index or a deployment setting, so I follow the problem across layers until I find its cause.</p></div>
        <div><h3>Development philosophy</h3><p>Understand the requirement before writing code. Keep designs as simple as the problem allows. Ship software that someone can operate and change later, including me a year from now.</p></div>
        <div><h3>Areas of expertise</h3><${Tags} items=${["Web applications", "GPS tracking systems", "Backend services and REST APIs", "Database design and optimization", "Mobile applications", "System integration", "Deployment and support"]}/></div>
      </div>
    </div>
  <//>`;

  const Skills = () => html`<${Section} id="skills" title="Technical skills" intro="The tools I work with, grouped by the part of the system they serve.">
    <div className="skills">${SKILLS.map(([group, items]) => html`<div className="skill-row" key=${group}><h3>${group}</h3><${Tags} items=${items}/></div>`)}</div>
  <//>`;

  function Projects() {
    const [tab, setTab] = useState(0);
    const onKey = (e) => {
      const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      const next = (tab + n + PROJECTS.length) % PROJECTS.length;
      setTab(next); document.getElementById("tab-" + PROJECTS[next].id).focus();
    };
    const p = PROJECTS[tab];
    return html`<${Section} id="projects" title="Featured projects" intro="Four systems I have worked on. Items marked TODO are still to be documented.">
      <article className="flagship">
        <h3>${GPS.name}</h3>
        <p className="flag-lead">Location data arrives continuously from a fleet of GPS devices, and web applications and APIs serve it.</p>
        <dl className="scale">
          <div><dt>GPS devices, approximately</dt><dd>20,000–50,000</dd></div>
          <div><dt>Reporting interval per device</dt><dd>1 minute</dd></div>
          <div><dt>Average incoming reports, calculated*</dt><dd>≈ 330–830 / s</dd></div>
        </dl>
        <p className="foot">*Fleet size divided by 60 seconds, assuming evenly spread reports. A derived estimate, not a measured figure.</p>
        <${CaseStudy} p=${GPS}/>
      </article>
      <h3 className="more">More projects</h3>
      <div className="tabs" role="tablist" aria-label="More projects" onKeyDown=${onKey}>
        ${PROJECTS.map((q, i) => html`<button type="button" role="tab" key=${q.id} id=${"tab-" + q.id} aria-selected=${tab === i} aria-controls="project-panel" tabIndex=${tab === i ? 0 : -1} onClick=${() => setTab(i)}>${q.short}</button>`)}
      </div>
      <article className="panel" role="tabpanel" id="project-panel" aria-labelledby=${"tab-" + p.id}>
        <h3>${p.name}</h3>
        <${CaseStudy} key=${p.id} p=${p}/>
      </article>
    <//>`;
  }

  const LAYERS = [
    ["Frontend architecture", "Component-based web interfaces with functional components and centralised state.", "React, Vue.js, Redux, Vuex"],
    ["API integration", "REST APIs that connect the frontend, mobile clients and external company systems.", "REST API, real-time data workflows"],
    ["Backend architecture", "Services that hold business logic, process incoming data and expose it safely to clients.", "Java, Spring Boot, NestJS, JPA, HQL"],
    ["Database design", "Relational and document data, with queries and indexes tuned to how the data is read.", "MariaDB, MySQL, MongoDB"],
    ["Deployment architecture", "Containerised applications deployed and run on Linux servers.", "Docker, Kubernetes, Linux"],
    ["System maintenance", "Troubleshooting, production support and steady improvement after release.", "Production support"]
  ];

  const Architecture = () => html`<${Section} id="architecture" title="System architecture and engineering" intro="I work across the whole application, so a change in one layer is designed with the others in mind.">
    <ol className="stack" aria-label="Layers of an application, from interface to operations">
      ${LAYERS.map(([name, text, tech]) => html`<li key=${name}><h3>${name}</h3><p>${text}</p><span>${tech}</span></li>`)}
    </ol>
    <div className="deploy"><h3>Deployment architecture diagram</h3><${DiagramSlot} id="deploy"/></div>
  <//>`;

  const CAPS = [
    ["End-to-End System Development", "Taking a project from requirements to a running, maintained system."],
    ["Frontend & Backend Development", "Building the interface and the services behind it as one product."],
    ["Database Design & Optimization", "Schema design, query tuning and indexing."],
    ["REST API Development", "Designing and building APIs for web, mobile and partner clients."],
    ["External System Integration", "Delivering data between this platform and other companies' systems."],
    ["Mobile Application Development", "Cross-platform apps with Ionic and Capacitor, including location features."],
    ["Deployment & Infrastructure", "Docker and Kubernetes deployments on Linux."],
    ["Production Troubleshooting", "Finding the cause of live issues and fixing it."]
  ];
  const Capabilities = () => html`<${Section} id="capabilities" title="Engineering capabilities">
    <ul className="caps">${CAPS.map(([t, d]) => html`<li key=${t}><h3>${t}</h3><p>${d}</p></li>`)}</ul>
  <//>`;

  const STEPS = [
    ["Requirements Analysis", "Clarify who needs what, and why."],
    ["System Design", "Choose the structure and boundaries."],
    ["Database & API Design", "Define data and contracts."],
    ["Frontend / Backend Development", "Build in working increments."],
    ["Testing & Integration", "Verify the parts together."],
    ["Deployment", "Release to the target environment."],
    ["Maintenance & Improvement", "Monitor, fix and refine."]
  ];
  const Workflow = () => html`<${Section} id="workflow" title="Development workflow" intro="The path a feature or system takes, and returns to as it improves.">
    <ol className="timeline">${STEPS.map(([t, d], i) => html`<li key=${t}><span className="dot">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)}</ol>
  <//>`;

  const Experience = () => html`<${Section} id="experience" title="Work experience">
    <div className="job">
      <div>
        <h3>Programmer / Full-stack Developer</h3>
        <p className="company">Andaman Tracking Co., Ltd.</p>
        <p>Phuket, Thailand</p>
        <p>November 2019 – Present</p>
      </div>
      <${List} items=${["Develop and maintain company software systems.", "Design and implement frontend and backend applications.", "Develop and maintain REST APIs.", "Work with relational and NoSQL databases.", "Optimize database queries and indexes.", "Deploy applications using Docker and Kubernetes.", "Integrate GPS data with external partner systems.", "Troubleshoot and improve production systems."]}/>
    </div>
    ${EARLIER_JOBS.map((j) => html`<div className="job" key=${j.company}>
      <div>
        <h3>${j.title}</h3>
        <p className="company">${j.company}</p>
        <p>${j.location}</p>
        <p>${j.period}</p>
      </div>
      <${List} items=${j.items}/>
    </div>`)}
    <div className="job" id="education">
      <div>
        <h3>Education</h3>
        <p className="company">${EDUCATION.school}</p>
        <p>${EDUCATION.location}</p>
        <p>${EDUCATION.year}</p>
      </div>
      <${List} items=${[EDUCATION.degree, EDUCATION.faculty, EDUCATION.gpa]}/>
    </div>
  <//>`;

  function Contact() {
    const [status, setStatus] = useState("");
    const copy = () => {
      const fail = () => setStatus("Copy was blocked. Select the address above to copy it.");
      try { navigator.clipboard.writeText(CONTACT.email).then(() => setStatus("Email address copied."), fail); } catch (_) { fail(); }
    };
    const profile = (label, url) => html`<div><dt>${label}</dt><dd>${url ? html`<a href=${url} target="_blank" rel="noopener">${url.replace(/^https?:\/\/(www\.)?/, "")}</a>` : html`<${Text} value=${"TODO: add " + label + " URL"}/>`}</dd></div>`;
    return html`<${Section} id="contact" title="Let's talk">
      <div className="contact">
        <div>
          <p className="closing">If you need a developer who can take a system from the first requirement to production and keep it running, I would be glad to hear from you.</p>
          <div className="actions">
            <a className="btn primary" href=${"mailto:" + CONTACT.email + "?subject=Portfolio%20enquiry"}>Contact Me</a>
            <button type="button" className="btn" onClick=${copy}>Copy email</button>
          </div>
          <p className="status" role="status">${status}</p>
        </div>
        <dl className="details">
          <div><dt>Name</dt><dd>Chanuwat Thongbut</dd></div>
          <div><dt>Title</dt><dd>Senior Full-stack Developer</dd></div>
          <div><dt>Location</dt><dd>Phuket, Thailand</dd></div>
          <div><dt>Email</dt><dd>${CONTACT.email}</dd></div>
          ${CONTACT.linkedin && profile("LinkedIn", CONTACT.linkedin)}
          ${profile("GitHub", CONTACT.github)}
        </dl>
      </div>
    <//>`;
  }

  const App = () => html`<${React.Fragment}>
    <a className="skip" href="#about" onClick=${go("about")}>Skip to content</a>
    <${Header}/>
    <main><${Hero}/><${About}/><${Skills}/><${Projects}/><${Architecture}/><${Capabilities}/><${Workflow}/><${Experience}/><${Contact}/></main>
    <footer><div className="wrap"><span>© ${new Date().getFullYear()} Chanuwat Thongbut</span><a href="#home" onClick=${go("home")}>Back to top</a></div></footer>
  <//>`;

  ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
  if (location.hash) setTimeout(() => { const el = document.getElementById(location.hash.slice(1)); el && el.scrollIntoView(); }, 60);
})();
