import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const PERSONAL = {
  name: "Shishir Singh Thakuri",
  shortName: "Shishir",
  initials: "SST",
  title: "Data Analyst",
  location: "Khajura-2, Banke, Nepal",
  email: "shishirsinghthakuri058@gmail.com",
  phone: "+977 9825571038",
  linkedin: "https://www.linkedin.com/in/shishirsinghthakuri/",
  github: "https://github.com/shishirsingh121",
  portfolio: "https://shishirsingh121.github.io/my_portfolio/",
  summary:
    "Results-driven Data Analyst with expertise in data cleaning, exploratory analysis, and predictive modeling. Proficient in Python and machine learning algorithms, delivering high-quality, data-driven solutions. Committed to driving success through accurate insights and innovative problem-solving.",
};

const TYPED_ROLES = [
  "Data Analyst",
  "Data Scientist",
  "Python Developer",
  "Power BI Developer",
];

const SKILLS = [
  {
    category: "Programming",
    icon: "💻",
    items: [
      { name: "Python", level: 88 },
      { name: "SQL", level: 82 },
    ],
  },
  {
    category: "Data Analysis",
    icon: "📊",
    items: [
      { name: "Pandas", level: 87 },
      { name: "NumPy", level: 83 },
      { name: "Scikit-Learn", level: 65 },
    ],
  },
  {
    category: "Visualization",
    icon: "📈",
    items: [
      { name: "Matplotlib", level: 85 },
      { name: "Seaborn", level: 85 },
      { name: "Power BI", level: 75 },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    items: [
      { name: "MySQL / SQL", level: 80 },
      { name: "Database Design", level: 72 },
    ],
  },
  {
    category: "Machine Learning",
    icon: "🤖",
    items: [
      { name: "Regression", level: 68 },
      { name: "Classification", level: 65 },
      { name: "Model Evaluation", level: 70 },
    ],
  },
  {
    category: "Productivity Tools",
    icon: "🛠️",
    items: [
      { name: "Microsoft Excel", level: 80 },
      { name: "Word & PowerPoint", level: 78 },
      { name: "Git & GitHub", level: 75 },
    ],
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "Store Sales Analysis",
    desc: "Performed exploratory data analysis to uncover trends, seasonal patterns, and sales drivers across different stores. Used visualization tools and statistical methods to support business insights and decision-making.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
    github: "https://github.com/shishirsingh121/retail-sales-analysis",
  },
  {
    id: "02",
    title: "Zomato Data Analysis",
    desc: "Analyzed Zomato restaurant data to extract customer preferences, popular cuisines, and location-based trends. Utilized Python and data visualization libraries to derive actionable insights.",
    tags: ["Python", "Pandas", "Seaborn", "Data Viz"],
    github: "https://github.com/shishirsingh121/Zomato-data-analysis",
  },
  {
    id: "03",
    title: "School Data Analysis",
    desc: "Cleaned and transformed school datasets into usable form, uncovering hidden details and performing result analysis using both Pandas and SQL.",
    tags: ["Python", "SQL", "Pandas", "Reporting"],
    github: "https://github.com/shishirsingh121/pandas_project/tree/main/school_data",
    githubSQL: "https://github.com/shishirsingh121/SQL_project/tree/main/student%20data%20analysis",
  },
  {
    id: "04",
    title: "E-Commerce SQL Database",
    desc: "Designed and implemented a complete SQL database schema for an e-commerce platform, including tables for customers, products, orders, payments, reviews, and carts. Wrote complex SQL queries to support order tracking, payment processing, inventory management, and customer behavior analysis.",
    tags: ["SQL", "MySQL", "Database Design", "Analytics"],
    github: "https://github.com/shishirsingh121/SQL_project/blob/main/e-commerce/ecommerce.sql",
  },
];

const EXPERIENCE = [
  {
    period: "01/11/2025 – 30/02/2026",
    type: "Internship",
    role: "Data Analyst",
    org: "Sipalya Info Tech Pvt, Ltd.",
    points: [
      "Completed a 3-month intensive training in python, Data visualization, Data Analysis and Machine learning.",
      "Certificate No: 147/79",
      "Instructor: Mr.Soraj Giri .",
    ],
  },
  {
    period: "05/02/2025 – 21/04/2025",
    type: "Internship",
    role: "Data Analyst",
    org: "Tech Decoder Nepal Pvt. Ltd., Kohalpur, Banke",
    points: [
      "Performed data cleaning, transformation, and visualization using Python libraries (Pandas, NumPy, Seaborn).",
      "Conducted exploratory data analysis to identify trends and support business insights.",
      "Created clear visual reports and dashboards to communicate findings effectively.",
    ],
  },
];

const EDUCATION = [
  {
    period: "2077–2082 BS",
    type: "Bachelor's Degree",
    role: "BSc. CSIT — Computer Science & Information Technology",
    org: "Mahendra Multiple Campus, Nepalgunj, Banke",
  },
  {
    period: "2077 BS (2020 AD)",
    type: "Higher Secondary (10+2)",
    role: "Higher Secondary Level — Science",
    org: "Holyland English Secondary School, Nepalgunj, Banke",
  },
  {
    period: "2074 BS (2018 AD)",
    type: "SEE",
    role: "Secondary Education Examination (SEE)",
    org: "Gurans Childhood Academy, Khajura-2, Banke",
  },
];

const STATS = [
  { value: "4+", label: "Projects Completed" },
  { value: "2.5mo", label: "Industry Internship" },
  { value: "3+", label: "Years Coding" },
  { value: "3", label: "Languages Spoken" },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useScrollSpy(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 120;
      let current = "";
      ids.forEach((id) => {
        const el = document.getElementById(id.toLowerCase());
        if (el && el.offsetTop <= scrollY) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useTypewriter(roles) {
  const [typed, setTyped] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 55 : 105;
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setTyped(current.slice(0, charIdx + 1));
        setCharIdx(charIdx + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1500);
      } else if (deleting && charIdx > 0) {
        setTyped(current.slice(0, charIdx - 1));
        setCharIdx(charIdx - 1);
      } else {
        setDeleting(false);
        setRoleIdx((roleIdx + 1) % roles.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx, roles]);

  return typed;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={S.nav}>
      <a
        href={PERSONAL.portfolio}
        target="_blank"
        rel="noreferrer"
        style={S.navBrand}
      >
        SHISHIR.SINGH
      </a>

      <ul style={S.navLinks}>
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button
              onClick={() => scrollTo(link)}
              style={{
                ...S.navLink,
                color: active === link ? "#1D9E75" : "#888780",
                borderBottom:
                  active === link
                    ? "1.5px solid #1D9E75"
                    : "1.5px solid transparent",
              }}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      <a
        href={`mailto:${PERSONAL.email}`}
        style={S.navCta}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#0F6E56")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#1D9E75")}
      >
        Hire Me
      </a>

      <button
        style={S.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div style={S.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={S.mobileLink}
            >
              {link}
            </button>
          ))}
          <a href={`mailto:${PERSONAL.email}`} style={{ ...S.mobileLink, color: "#1D9E75", textDecoration: "none" }}>
            Hire Me ↗
          </a>
        </div>
      )}
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  const typed = useTypewriter(TYPED_ROLES);
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="about" style={S.hero}>
      <div style={S.heroInner}>
        {/* LEFT */}
        <div style={S.heroLeft}>
          <div style={S.heroPill}>
            <span style={S.pillDot} />
            Open to opportunities
          </div>

          <h1 style={S.heroName}>
            Hi, I'm{" "}
            <span style={{ color: "#1D9E75" }}>{PERSONAL.shortName}</span>
            <br />
            Singh Thakuri
          </h1>

          <div style={S.typeRow}>
            <span style={{ color: "#1D9E75", fontFamily: "monospace", fontWeight: 600 }}>
              {typed}
            </span>
            <span style={S.cursor}>|</span>
          </div>

          <p style={S.heroBio}>{PERSONAL.summary}</p>

          <div style={S.heroBtns}>
            <button
              style={S.btnPrimary}
              onClick={() => scrollTo("projects")}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#0F6E56")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#1D9E75")}
            >
              View Projects →
            </button>
            <button
              style={S.btnOutline}
              onClick={() => scrollTo("contact")}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#1D9E75";
                e.currentTarget.style.color = "#1D9E75";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.14)";
                e.currentTarget.style.color = "#5F5E5A";
              }}
            >
              Get in Touch
            </button>
          </div>

          <div style={S.socialRow}>
            {[
              { label: "GitHub ↗", href: PERSONAL.github },
              { label: "LinkedIn ↗", href: PERSONAL.linkedin },
              { label: "Portfolio ↗", href: PERSONAL.portfolio },
              { label: "Email ↗", href: `mailto:${PERSONAL.email}` },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                style={S.socialLink}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#1D9E75")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#888780")}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={S.heroRight}>
          <div style={S.avatarRing}>
            <div style={{ textAlign: "center" }}>
              <span style={S.avatarInitials}>{PERSONAL.initials}</span>
              <span style={S.avatarSub}>{PERSONAL.title}</span>
            </div>
          </div>
          <span style={{ fontSize: 13, color: "#888780" }}>
            📍 {PERSONAL.location}
          </span>
          <div style={S.statsGrid}>
            {STATS.map((s) => (
              <div key={s.label} style={S.statCard}>
                <span style={S.statVal}>{s.value}</span>
                <span style={S.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────────────────────
function SkillBar({ name, level, inView }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: "#1a1a1a" }}>{name}</span>
        <span style={{ fontSize: 11, color: "#1D9E75", fontFamily: "monospace", fontWeight: 600 }}>
          {level}%
        </span>
      </div>
      <div style={S.barTrack}>
        <div
          style={{
            height: "100%",
            width: inView ? `${level}%` : "0%",
            background: "linear-gradient(90deg, #1D9E75, #5DCAA5)",
            borderRadius: 10,
            transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </div>
    </div>
  );
}

function Skills() {
  const [ref, inView] = useInView(0.08);
  return (
    <section id="skills" style={S.section} ref={ref}>
      <p style={S.sectionLabel}>Toolkit</p>
      <h2 style={S.sectionTitle}>Skills &amp; Proficiency</h2>
      <div style={S.skillsGrid}>
        {SKILLS.map((cat) => (
          <div key={cat.category} style={S.skillCard}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 18 }}>{cat.icon}</span>
              <span style={S.skillCatTitle}>{cat.category}</span>
            </div>
            {cat.items.map((item) => (
              <SkillBar key={item.name} name={item.name} level={item.level} inView={inView} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── PROJECTS ─────────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      style={{
        ...S.projectCard,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s ease ${index * 0.1}s, border-color 0.2s, box-shadow 0.2s`,
        borderColor: hovered ? "#1D9E75" : "rgba(0,0,0,0.1)",
        boxShadow: hovered ? "0 6px 28px rgba(29,158,117,0.1)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span style={S.projectNum}>{project.id}</span>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 8 }}>
          <h3 style={S.projectTitle}>{project.title}</h3>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            {project.githubSQL && (
              <a
                href={project.githubSQL}
                target="_blank"
                rel="noreferrer"
                style={{ ...S.ghLink, color: hovered ? "#1D9E75" : "#888780" }}
              >
                SQL ↗
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              style={{ ...S.ghLink, color: hovered ? "#1D9E75" : "#888780" }}
            >
              GitHub ↗
            </a>
          </div>
        </div>
        <p style={S.projectDesc}>{project.desc}</p>
        <div style={S.tagsRow}>
          {project.tags.map((tag) => (
            <span key={tag} style={S.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ ...S.section, background: "#f8faf9" }}>
      <p style={S.sectionLabel}>Work</p>
      <h2 style={S.sectionTitle}>Featured Projects</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

// ── EXPERIENCE & EDUCATION ────────────────────────────────────────────────────
function TimelineItem({ item, index, last }) {
  const [ref, inView] = useInView(0.1);
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        gap: "1.25rem",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-20px)",
        transition: `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`,
      }}
    >
      {/* timeline spine */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
        <div style={S.tDot} />
        {!last && <div style={S.tLine} />}
      </div>

      {/* content */}
      <div style={{ flex: 1, paddingBottom: last ? 0 : "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={S.expType}>{item.type}</span>
            <h3 style={S.expRole}>{item.role}</h3>
            <p style={S.expOrg}>{item.org}</p>
            <p style={S.expPeriod}>{item.period}</p>
          </div>
          {item.points && (
            <button
              onClick={() => setOpen(!open)}
              style={S.expandBtn}
              aria-label={open ? "Collapse" : "Expand"}
            >
              {open ? "−" : "+"}
            </button>
          )}
        </div>

        {open && item.points && (
          <ul style={S.bulletList}>
            {item.points.map((pt, i) => (
              <li key={i} style={S.bulletItem}>
                <span style={{ color: "#1D9E75", flexShrink: 0, marginRight: 8 }}>›</span>
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Experience() {
  const allItems = [
    ...EXPERIENCE,
    ...EDUCATION,
  ];

  return (
    <section id="experience" style={S.section}>
      <p style={S.sectionLabel}>Journey</p>
      <h2 style={S.sectionTitle}>Experience &amp; Education</h2>
      <div style={{ paddingLeft: 8 }}>
        {allItems.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} last={i === allItems.length - 1} />
        ))}
      </div>
    </section>
  );
}

// ── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 6000);
  };

  const inp = (field) => ({
    ...S.input,
    borderColor: errors[field] ? "#E24B4A" : "rgba(0,0,0,0.12)",
  });

  const CONTACT_LINKS = [
    { icon: "✉", label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
    { icon: "📞", label: "Phone", value: PERSONAL.phone, href: `tel:${PERSONAL.phone.replace(/\s/g, "")}` },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/shishirsinghthakuri", href: PERSONAL.linkedin },
    { icon: "🐙", label: "GitHub", value: "github.com/shishirsingh121", href: PERSONAL.github },
    { icon: "🌐", label: "Portfolio", value: "shishirsingh121.github.io/my_portfolio", href: PERSONAL.portfolio },
    { icon: "📍", label: "Location", value: PERSONAL.location, href: "#" },
  ];

  return (
    <section id="contact" style={{ ...S.section, background: "#f8faf9" }}>
      <p style={S.sectionLabel}>Contact</p>
      <h2 style={S.sectionTitle}>Let's Work Together</h2>
      <div style={S.contactGrid}>
        {/* LEFT */}
        <div>
          <p style={{ fontSize: 14, color: "#5F5E5A", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            Open to Data Analyst, Data Science, and BI roles — remote or on-site in Nepal. Let's
            connect and build something data-driven.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CONTACT_LINKS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                style={S.contactLink}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#1D9E75")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)")}
              >
                <span style={S.contactIcon}>{c.icon}</span>
                <div>
                  <p style={{ fontSize: 11, color: "#888780", margin: 0 }}>{c.label}</p>
                  <p style={{ fontSize: 13, color: "#1a1a1a", margin: 0, fontWeight: 500 }}>
                    {c.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {sent && (
            <div style={S.successMsg}>
              ✅ Message sent! Shishir will get back to you soon.
            </div>
          )}
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <input
                placeholder="Your name"
                style={inp("name")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p style={S.errTxt}>{errors.name}</p>}
            </div>
            <div style={{ flex: 1 }}>
              <input
                placeholder="Your email"
                style={inp("email")}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p style={S.errTxt}>{errors.email}</p>}
            </div>
          </div>
          <div>
            <input
              placeholder="Subject"
              style={inp("subject")}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
            {errors.subject && <p style={S.errTxt}>{errors.subject}</p>}
          </div>
          <div>
            <textarea
              placeholder="Your message..."
              style={{
                ...inp("message"),
                height: 130,
                resize: "vertical",
                fontFamily: "inherit",
              }}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <p style={S.errTxt}>{errors.message}</p>}
          </div>
          <button
            onClick={handleSubmit}
            style={S.submitBtn}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0F6E56")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1D9E75")}
          >
            Send Message →
          </button>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={S.footer}>
      <a href={PERSONAL.portfolio} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
        <p style={{ fontFamily: "monospace", color: "#1D9E75", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>
          SHISHIR.SINGH
        </p>
      </a>
      <p style={{ fontSize: 12, color: "#888780", marginBottom: 12 }}>
        Data Analyst · Banke, Nepal · © 2026 Shishir Singh Thakuri
      </p>
      <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
        {[
          { label: "GitHub", href: PERSONAL.github },
          { label: "LinkedIn", href: PERSONAL.linkedin },
          { label: "Portfolio", href: PERSONAL.portfolio },
          { label: "Email", href: `mailto:${PERSONAL.email}` },
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 12, color: "#5F5E5A", textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1D9E75")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#5F5E5A")}
          >
            {l.label} ↗
          </a>
        ))}
      </div>
    </footer>
  );
}

// ─── STYLE TOKENS ─────────────────────────────────────────────────────────────

const S = {
  /* NAV */
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: "rgba(255,255,255,0.96)", backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0,0,0,0.08)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 2rem", height: 58,
  },
  navBrand: {
    fontFamily: "monospace", fontSize: 14, fontWeight: 700,
    color: "#1D9E75", letterSpacing: "0.06em", textDecoration: "none",
  },
  navLinks: { display: "flex", gap: "1.8rem", listStyle: "none", padding: 0, margin: 0 },
  navLink: {
    background: "none", border: "none", cursor: "pointer",
    fontSize: 13, fontWeight: 400, padding: "2px 0", transition: "color 0.2s",
  },
  navCta: {
    background: "#1D9E75", color: "#fff", padding: "7px 18px",
    borderRadius: 7, fontSize: 13, fontWeight: 500, textDecoration: "none",
    transition: "background 0.2s",
  },
  hamburger: {
    display: "none", background: "none", border: "none",
    fontSize: 20, cursor: "pointer", color: "#1a1a1a",
  },
  mobileMenu: {
    position: "absolute", top: 58, left: 0, right: 0,
    background: "#fff", borderBottom: "1px solid rgba(0,0,0,0.1)",
    display: "flex", flexDirection: "column", padding: "1rem 2rem",
  },
  mobileLink: {
    background: "none", border: "none", textAlign: "left",
    padding: "11px 0", fontSize: 15, color: "#1a1a1a", cursor: "pointer",
    borderBottom: "1px solid rgba(0,0,0,0.06)",
  },

  /* HERO */
  hero: {
    minHeight: "100vh", display: "flex", alignItems: "center",
    padding: "100px 2rem 5rem", background: "#fff",
  },
  heroInner: {
    maxWidth: 960, margin: "0 auto", width: "100%",
    display: "grid", gridTemplateColumns: "1fr 300px", gap: "4rem", alignItems: "center",
  },
  heroLeft: { display: "flex", flexDirection: "column" },
  heroPill: {
    display: "inline-flex", alignItems: "center", gap: 7,
    fontSize: 12, color: "#1D9E75", fontWeight: 500,
    background: "#E1F5EE", padding: "5px 13px", borderRadius: 20,
    marginBottom: "1.25rem", width: "fit-content",
  },
  pillDot: {
    width: 7, height: 7, borderRadius: "50%", background: "#1D9E75",
    animation: "pulseGreen 2s infinite",
  },
  heroName: {
    fontSize: "3rem", fontWeight: 700, lineHeight: 1.1,
    letterSpacing: "-0.025em", color: "#1a1a1a", marginBottom: "1rem",
  },
  typeRow: {
    fontSize: "1.35rem", fontWeight: 600, marginBottom: "1.25rem",
    display: "flex", alignItems: "center", height: 38,
  },
  cursor: {
    color: "#1D9E75", animation: "blink 1s step-end infinite", marginLeft: 2,
  },
  heroBio: {
    fontSize: 15, color: "#5F5E5A", lineHeight: 1.78,
    maxWidth: 520, marginBottom: "2rem",
  },
  heroBtns: { display: "flex", gap: 12, flexWrap: "wrap", marginBottom: "1.5rem" },
  btnPrimary: {
    background: "#1D9E75", color: "#fff", border: "none",
    padding: "11px 24px", borderRadius: 8, fontSize: 14,
    fontWeight: 500, cursor: "pointer", transition: "background 0.2s",
  },
  btnOutline: {
    background: "transparent", color: "#5F5E5A",
    border: "1px solid rgba(0,0,0,0.14)", padding: "11px 24px",
    borderRadius: 8, fontSize: 14, cursor: "pointer", transition: "all 0.2s",
  },
  socialRow: { display: "flex", gap: "1.4rem", flexWrap: "wrap" },
  socialLink: { fontSize: 13, color: "#888780", textDecoration: "none", transition: "color 0.2s" },
  heroRight: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem",
  },
  avatarRing: {
    width: 196, height: 196, borderRadius: "50%",
    border: "2.5px solid #1D9E75",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "linear-gradient(135deg, #E1F5EE 0%, #9FE1CB 100%)",
    boxShadow: "0 0 0 8px rgba(29,158,117,0.08)",
  },
  avatarInitials: {
    display: "block", fontSize: "3rem", fontWeight: 700,
    color: "#0F6E56", fontFamily: "monospace", lineHeight: 1,
  },
  avatarSub: {
    fontSize: 11, color: "#1D9E75", letterSpacing: "0.06em",
    fontWeight: 600, display: "block",
  },
  statsGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%",
  },
  statCard: {
    background: "#f8faf9", border: "1px solid rgba(0,0,0,0.08)",
    borderRadius: 8, padding: "10px 12px", textAlign: "center",
  },
  statVal: {
    display: "block", fontSize: "1.5rem", fontWeight: 700,
    color: "#1D9E75", fontFamily: "monospace",
  },
  statLabel: { fontSize: 10, color: "#888780", lineHeight: 1.4 },

  /* SECTIONS */
  section: { maxWidth: 960, margin: "0 auto", padding: "5rem 2rem" },
  sectionLabel: {
    fontFamily: "monospace", fontSize: 11, color: "#1D9E75",
    letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 5,
  },
  sectionTitle: {
    fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em",
    color: "#1a1a1a", marginBottom: "2.5rem",
  },

  /* SKILLS */
  skillsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem",
  },
  skillCard: {
    background: "#fff", border: "1px solid rgba(0,0,0,0.09)",
    borderRadius: 12, padding: "1.25rem 1.4rem",
  },
  skillCatTitle: {
    fontSize: 12, fontWeight: 700, color: "#1D9E75",
    textTransform: "uppercase", letterSpacing: "0.06em",
  },
  barTrack: { height: 5, background: "#E1F5EE", borderRadius: 10, overflow: "hidden" },

  /* PROJECTS */
  projectCard: {
    background: "#fff", border: "1px solid rgba(0,0,0,0.1)",
    borderRadius: 14, padding: "1.5rem 1.75rem",
    display: "flex", gap: "1.5rem", cursor: "default",
  },
  projectNum: {
    fontFamily: "monospace", fontSize: 12, color: "#9FE1CB",
    fontWeight: 700, paddingTop: 3, minWidth: 28,
  },
  projectTitle: { fontSize: 15, fontWeight: 700, color: "#1a1a1a" },
  projectDesc: { fontSize: 13, color: "#5F5E5A", lineHeight: 1.66, marginBottom: 12, marginTop: 4 },
  tagsRow: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: {
    fontFamily: "monospace", fontSize: 11,
    background: "#E1F5EE", color: "#0F6E56",
    padding: "3px 10px", borderRadius: 5, fontWeight: 500,
  },
  ghLink: { fontSize: 12, textDecoration: "none", transition: "color 0.2s" },

  /* TIMELINE */
  tDot: {
    width: 12, height: 12, borderRadius: "50%",
    background: "#1D9E75", border: "2px solid #fff",
    boxShadow: "0 0 0 2px #1D9E75", flexShrink: 0,
  },
  tLine: { width: 2, flex: 1, background: "#E1F5EE", marginTop: 6 },
  expType: {
    fontSize: 11, fontWeight: 700, color: "#1D9E75",
    textTransform: "uppercase", letterSpacing: "0.07em",
  },
  expRole: { fontSize: 16, fontWeight: 700, color: "#1a1a1a", margin: "3px 0 2px" },
  expOrg: { fontSize: 13, color: "#1D9E75", marginBottom: 2 },
  expPeriod: { fontSize: 12, color: "#888780", fontFamily: "monospace", marginBottom: 10 },
  expandBtn: {
    background: "#E1F5EE", border: "none", color: "#1D9E75",
    width: 28, height: 28, borderRadius: "50%", cursor: "pointer",
    fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, fontWeight: 700,
  },
  bulletList: { listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 6 },
  bulletItem: { fontSize: 13, color: "#5F5E5A", display: "flex", lineHeight: 1.65 },

  /* CONTACT */
  contactGrid: {
    display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "3rem",
  },
  contactLink: {
    display: "flex", alignItems: "center", gap: 12, textDecoration: "none",
    padding: "10px 14px", border: "1px solid rgba(0,0,0,0.1)",
    borderRadius: 9, transition: "border-color 0.2s", background: "#fff",
  },
  contactIcon: {
    width: 36, height: 36, background: "#E1F5EE", borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 16, flexShrink: 0,
  },
  input: {
    width: "100%", padding: "10px 13px",
    background: "#fff", border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 8, fontSize: 13, fontFamily: "inherit",
    color: "#1a1a1a", outline: "none", display: "block",
    transition: "border-color 0.2s",
  },
  errTxt: { fontSize: 11, color: "#E24B4A", margin: "3px 0 0" },
  successMsg: {
    background: "#E1F5EE", color: "#0F6E56", border: "1px solid #9FE1CB",
    borderRadius: 8, padding: "10px 14px", fontSize: 13, fontWeight: 500,
  },
  submitBtn: {
    background: "#1D9E75", color: "#fff", border: "none",
    padding: "12px 24px", borderRadius: 8, fontSize: 14,
    fontWeight: 600, cursor: "pointer", transition: "background 0.2s",
    alignSelf: "flex-start",
  },

  /* FOOTER */
  footer: {
    borderTop: "1px solid rgba(0,0,0,0.08)", padding: "2.5rem 2rem",
    textAlign: "center", background: "#fff",
  },
};

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────

const globalCSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: #fff; color: #1a1a1a;
  }
  input:focus, textarea:focus { border-color: #1D9E75 !important; outline: none; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes pulseGreen {
    0%,100%{ box-shadow: 0 0 0 0 rgba(29,158,117,0.45) }
    70%{ box-shadow: 0 0 0 8px rgba(29,158,117,0) }
  }
  @media (max-width: 760px) {
    nav ul { display: none !important; }
    nav a[href*="mailto"] { display: none !important; }
    nav button[aria-label="Toggle menu"] { display: block !important; }
  }
`;

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const active = useScrollSpy(NAV_LINKS);

  return (
    <>
      <style>{globalCSS}</style>
      <Navbar active={active} />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
