import React, { useEffect, useRef, useState } from "react";
import "./styles.css";

const A = "/assets/";

/* ---------- small building blocks ---------- */

function Reveal({ as: Tag = "div", children, className = "", delay = 0, ...rest }) {
  return (
    <Tag
      className={`reveal ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function ArrowRightIcon({ className = "" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M3.75 9h10.5m0 0L9 3.75M14.25 9 9 14.25"
      />
    </svg>
  );
}

function TryButton({
  light = false,
  white = false,
  lime = false,
  noArrow = false,
  href = "#contact",
  children = "Try Hirely",
  className = "",
}) {
  const variant = lime
    ? "btn-lime"
    : white
      ? "btn-white"
      : light
        ? "btn-light"
        : "btn-dark";

  return (
    <a className={`btn ${variant} ${noArrow ? "btn-plain" : "btn-with-arrow"} ${className}`.trim()} href={href}>
      <span className="btn-label-viewport">
        <span className="btn-label-track">
          <span className="btn-label">{children}</span>
          <span className="btn-label" aria-hidden="true">{children}</span>
        </span>
      </span>
      {!noArrow && (
        <span className="btn-arrow-viewport" aria-hidden="true">
          <ArrowRightIcon className="btn-arrow primary" />
          <ArrowRightIcon className="btn-arrow secondary" />
        </span>
      )}
    </a>
  );
}

const HOME_LINKS = [
  { label: "Home V1", href: "#top" },
  { label: "Home V2", href: "#top" },
];

const PAGE_COLUMNS = [
  {
    heading: "Pages",
    items: [
      { label: "Home V1", href: "#top", active: true },
      { label: "Home V2", href: "#top" },
      { label: "Feature", href: "#features" },
      { label: "Company", href: "#company" },
      { label: "Article", href: "#resources" },
    ],
  },
  {
    heading: "Inner Pages",
    items: [
      { label: "Pricing", href: "#pricing" },
      { label: "Article Single", href: "#resources" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drop, setDrop] = useState(null);
  const headRef = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (headRef.current && !headRef.current.contains(e.target)) setDrop(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDrop(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setDrop(null);
  };
  const toggleDrop = (name) => setDrop((v) => (v === name ? null : name));
  const canHoverDesktop = () => typeof window !== "undefined" && window.innerWidth >= 1200;
  const handleDropdownButtonClick = (name) => {
    if (canHoverDesktop()) {
      setDrop(name);
      return;
    }
    toggleDrop(name);
  };

  return (
    <header className="site-header" ref={headRef}>
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="Hirely home" onClick={closeAll}>
          <img src={`${A}logo.svg`} alt="Hirely" />
        </a>

        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <div
            className={`nav-drop ${drop === "home" ? "is-open" : ""}`}
            onMouseEnter={() => {
              if (canHoverDesktop()) setDrop("home");
            }}
            onMouseLeave={() => {
              if (canHoverDesktop()) setDrop((v) => (v === "home" ? null : v));
            }}
          >
            <button
              type="button"
              className="nav-link nav-button"
              aria-expanded={drop === "home"}
              aria-controls="home-menu"
              onClick={() => handleDropdownButtonClick("home")}
            >
              <span>Home</span>
              <img className="chev" src={`${A}dropdown.svg`} alt="" />
            </button>
            <div className="home-menu" id="home-menu">
              {HOME_LINKS.map((l) => (
                <a key={l.label} href={l.href} onClick={closeAll}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div
            className={`nav-drop ${drop === "pages" ? "is-open" : ""}`}
            onMouseEnter={() => {
              if (canHoverDesktop()) setDrop("pages");
            }}
            onMouseLeave={() => {
              if (canHoverDesktop()) setDrop((v) => (v === "pages" ? null : v));
            }}
          >
            <button
              type="button"
              className="nav-link nav-button"
              aria-expanded={drop === "pages"}
              aria-controls="pages-menu"
              onClick={() => handleDropdownButtonClick("pages")}
            >
              <span>Pages</span>
              <img className="chev" src={`${A}dropdown.svg`} alt="" />
            </button>
            <div className="mega" id="pages-menu">
              <span className="mega-bar" aria-hidden="true" />
              <div className="mega-links">
                {PAGE_COLUMNS.map((col) => (
                  <div className="mega-col" key={col.heading}>
                    <p className="mega-head">{col.heading}</p>
                    <div className="mega-list">
                      {col.items.map((it) => (
                        <a
                          key={it.label}
                          href={it.href}
                          className={it.active ? "is-active" : ""}
                          onClick={closeAll}
                        >
                          {it.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mega-utility">
                <p className="mega-head">Utility Pages</p>
                <a className="mega-card" href="#top" onClick={closeAll}>
                  404
                </a>
              </div>
            </div>
          </div>

          <a className="nav-link" href="#features" onClick={closeAll}>Features</a>
          <a className="nav-link" href="#company" onClick={closeAll}>Company</a>
          <a className="nav-link" href="#resources" onClick={closeAll}>Resources</a>

          <div className="mobile-actions">
            <a className="mini-link" href="#pricing" onClick={closeAll}>Pricing</a>
            <a className="mini-link" href="#contact" onClick={closeAll}>Contact</a>
          </div>
        </nav>

        <div className="nav-actions">
          <a className="mini-link" href="#pricing">Pricing</a>
          <a className="mini-link mini-link-dark" href="#contact">Contact</a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => {
              setMenuOpen((v) => !v);
              setDrop(null);
            }}
          >
            <img src={menuOpen ? `${A}menu-close.svg` : `${A}menu.svg`} alt="" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const visualRef = useRef(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (reduced.matches || window.innerWidth < 810) {
        el.style.transform = "";
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / 420));
      const rotateX = (24 * (1 - progress)).toFixed(2);
      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg)`;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <img className="hero-bg" src={`${A}hero-bg.webp`} alt="" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow hero-enter">Simple and integrated HR tools</p>

          <h1 className="hero-title hero-enter" style={{ animationDelay: "70ms" }}>
            Hirely, Simple<br />
            and hassle-free
          </h1>

          <p className="hero-sub hero-enter" style={{ animationDelay: "130ms" }}>
            Simple payroll, integrated HR tools, and expert support, all in one place.
          </p>

          <div className="hero-cta hero-enter" style={{ animationDelay: "190ms" }}>
            <a className="btn btn-hero-lime" href="#contact">Try Hirely for free</a>
            <a className="btn btn-hero-white" href="#contact">Book a demo</a>
          </div>
        </div>

        <div ref={visualRef} className="hero-visual hero-enter" style={{ animationDelay: "250ms" }}>
          <img src={`${A}hero-image.webp`} alt="Hirely HR dashboard preview" />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const cards = [
    {
      icon: "icon-integrated.svg",
      title: "Fully Integrated",
      text: "Connects with all major accounting software and pension schemes.",
    },
    {
      icon: "icon-support.svg",
      title: "Expert Support",
      text: "Get fast, accurate help from HR and payroll professionals.",
    },
    {
      icon: "icon-time.svg",
      title: "Time-Saving",
      text: "Run payroll in minutes, onboard employees easily, automate tasks.",
    },
  ];

  return (
    <section className="section benefits" id="features">
      <div className="container">
        <Reveal className="benefits-copy">
          <p className="eyebrow">Benefits</p>
          <h2 className="section-title">
            Save time<br />
            Stay compliant
          </h2>
          <p className="body-text">
            Simple payroll, integrated HR tools, and expert support, all in one place.
          </p>
          <TryButton />
        </Reveal>

        <Reveal className="benefit-list" delay={110}>
          {cards.map((c) => (
            <article className="benefit-card" key={c.title}>
              <img src={`${A}${c.icon}`} alt="" width="30" height="30" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function KeyFeatures() {
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      img: "feature-1.webp",
      title: "Seamless workflows with Hirely",
      text: "Seamless Integration Across All HR Processes From recruitment to employee engagement, Hirely integrates all your HR processes into one platform.",
    },
    {
      img: "feature-2.webp",
      title: "Unified HR Operations, Simplified",
      text: "Manage hiring, onboarding, payroll, and performance in one streamlined platform.",
    },
    {
      img: "feature-3.webp",
      title: "Modern HR, Built for Growing Teams",
      text: "Scale your people operations with flexible tools designed to adapt as your company grows.",
    },
  ];

  useEffect(() => {
    let raf = 0;
    const updateActiveFromScroll = () => {
      raf = 0;
      if (window.innerWidth <= 900) return;
      const anchorY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleSelectStep = (i) => {
    setActiveIndex(i);
    if (window.innerWidth > 900 && cardRefs.current[i]) {
      cardRefs.current[i].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="section key-features" id="company">
      <div className="container">
        <div className="key-layout">
          <div className="key-sticky-col">
            <Reveal className="key-head">
              <p className="eyebrow">Key Features</p>
              <h2 className="section-title">
                Hirely to match your HR and payroll needs.
              </h2>
              <p className="body-text">Concepts to fit your HR management app</p>
              <TryButton />

              <div className="key-steps" role="tablist" aria-label="Key feature highlights">
                {features.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === i}
                    className={`key-step ${activeIndex === i ? "is-active" : ""}`}
                    onClick={() => handleSelectStep(i)}
                  >
                    <div className="key-step-body">
                      <h3>{item.title}</h3>
                      <div className="key-step-desc">
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="key-cards">
            {features.map((item, i) => (
              <div
                key={item.img}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`key-card ${activeIndex === i ? "is-active" : ""}`}
              >
                <div className="key-card-inner">
                  <img
                    src={`${A}${item.img}`}
                    alt={item.title}
                    className={i === 0 ? "is-cover" : "is-contain"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const QUOTE_TEXT = "Hirely has redefined the way I manage recruitment, employee engagement, and HR workflows.";

function Testimonial() {
  const sectionRef = useRef(null);
  const [revealProgress, setRevealProgress] = useState(0.18);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      setRevealProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.min(1, Math.max(0.15, (vh * 0.85 - rect.top) / (vh * 0.65)));
      setRevealProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const chars = Array.from(QUOTE_TEXT);
  const activeCharCount = Math.round(chars.length * revealProgress);

  return (
    <section className="testimonial" ref={sectionRef}>
      <img className="testimonial-bg" src={`${A}testimonial-bg.webp`} alt="" />
      <div className="container testimonial-inner">
        <Reveal className="quote-mark">
          <img src={`${A}testimonial-icon.svg`} alt="" width="55" height="42" />
        </Reveal>
        <h3 className="quote">
          {chars.map((ch, idx) => (
            <span
              key={idx}
              className="quote-char"
              style={{ opacity: idx < activeCharCount ? 1 : 0.2 }}
            >
              {ch}
            </span>
          ))}
        </h3>
        <Reveal className="quote-author" delay={120}>
          <img src={`${A}testimonial-logo.svg`} alt="attracts" width="114" height="20" />
          <span className="quote-divider" aria-hidden="true" />
          <div className="author-meta">
            <p className="author-name">Leo Geidt</p>
            <p className="author-role">Founder</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AppSection() {
  const countRef = useRef(null);
  const [teamCount, setTeamCount] = useState(0);

  useEffect(() => {
    const el = countRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setTeamCount(4200);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      setTeamCount(4200);
      return;
    }

    let started = false;
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const start = performance.now();
        const duration = 1200;
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setTeamCount(Math.round(4200 * eased));
          if (t < 1) raf = window.requestAnimationFrame(step);
        };
        setTeamCount(0);
        raf = window.requestAnimationFrame(step);
      },
      { threshold: 0.05 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="section app-section" id="resources">
      <div className="container">
        <Reveal className="app-head">
          <p className="eyebrow">APP</p>
          <h2 className="section-title">Make payroll a breeze.</h2>
          <p className="body-text">
            Hirely connects with the tools you already use to make payroll a breeze.
          </p>
          <TryButton />
        </Reveal>

        <div className="app-cards">
          <Reveal className="app-card app-card-left" delay={0}>
            <div className="app-card-img">
              <img src={`${A}app-left.webp`} alt="Accurate & timely payments" />
            </div>
            <div className="app-card-copy">
              <h3>Accurate &amp; timely payments</h3>
              <p>Automatically calculate salaries, deductions, and bonuses to ensure employees.</p>
            </div>
          </Reveal>

          <Reveal className="app-card app-card-right" delay={90}>
            <div className="app-card-img-right">
              <img src={`${A}app-right.webp`} alt="Compliance made easy" />
              <div className="app-card-fade" aria-hidden="true" />
            </div>
            <div className="app-card-footer">
              <div className="app-card-copy">
                <h3>Compliance made easy</h3>
                <p>Stay aligned with local tax laws and labor regulations through built-in compliance features.</p>
              </div>
              <TryButton white className="btn-compliance" />
            </div>
          </Reveal>
        </div>

        <Reveal className="connect-line" delay={100}>
          <p ref={countRef}>
            Connect <strong>{teamCount.toLocaleString("en-US")}+</strong> High performing team
          </p>
        </Reveal>

        <Reveal className="marquee" delay={150}>
          <div className="marquee-track">
            {[...Array(2)].map((_, round) => (
              <div className="marquee-group" key={round} aria-hidden={round === 1}>
                {[
                  { file: "partner-1.svg", w: 114, h: 20 },
                  { file: "partner-2.svg", w: 88, h: 20 },
                  { file: "partner-3.svg", w: 51, h: 22 },
                  { file: "partner-4.svg", w: 55, h: 20 },
                  { file: "partner-5.svg", w: 66, h: 20 },
                ].map((p, i) => (
                  <img
                    src={`${A}${p.file}`}
                    alt="Partner logo"
                    width={p.w}
                    height={p.h}
                    style={{ width: `${p.w}px`, height: `${p.h}px` }}
                    key={`${round}-${i}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ExtraFeatures() {
  const [highlighted, setHighlighted] = useState(null);

  return (
    <section className="section extra-features">
      <div className="container">
        <Reveal className="extra-head">
          <p className="eyebrow">EXTRA FEATURES</p>
          <h2 className="section-title">Seamless operations and better outcomes.</h2>
          <p className="body-text">
            Say goodbye to spreadsheets and scattered systems. Keep detailed employee records.
          </p>
          <TryButton />
        </Reveal>

        <div className="extra-grid">
          <Reveal
            className={`extra-card ${highlighted === "smarter" ? "is-highlighted" : ""}`}
            delay={40}
          >
            <div className="extra-visual">
              <img className="extra-smarter-img" src={`${A}extra-image.webp`} alt="Smart notifications preview" />
            </div>
            <button
              type="button"
              className="extra-pill"
              onClick={() => setHighlighted((v) => (v === "smarter" ? null : "smarter"))}
            >
              Smarter
            </button>
            <h3>Smart Notifications &amp; Reminders</h3>
            <p>Stay ahead of critical tasks with automatic alerts and deadlines.</p>
          </Reveal>

          <Reveal
            className={`extra-card ${highlighted === "integrates" ? "is-highlighted" : ""}`}
            delay={120}
          >
            <div className="extra-visual extra-orbit-stage">
              <div className="orbit-glow" aria-hidden="true" />
              <div className="orbit-ring">
                <div className="orbit-slot slot-top"><img className="orbit-tile tile-top" src={`${A}tab-2.svg`} alt="" /></div>
                <div className="orbit-slot slot-right"><img className="orbit-tile tile-right" src={`${A}tab-4.svg`} alt="" /></div>
                <div className="orbit-slot slot-bottom"><img className="orbit-tile tile-bottom" src={`${A}tab-3.svg`} alt="" /></div>
                <div className="orbit-slot slot-left"><img className="orbit-tile tile-left" src={`${A}tab-1.svg`} alt="" /></div>
              </div>
              <img className="orbit-center" src={`${A}tab-center.svg`} alt="Hirely integrations" />
            </div>
            <button
              type="button"
              className="extra-pill"
              onClick={() => setHighlighted((v) => (v === "integrates" ? null : "integrates"))}
            >
              Integrates
            </button>
            <h3>Plug-and-play integrations with your favorite tools</h3>
            <p>
              Give employees control over their own data—from updating personal info to managing leave requests—all through a secure, intuitive portal.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const items = [
    {
      q: "What features are included in the HR management app?",
      a: "Our app offers employee onboarding, leave management, attendance tracking, payroll integration, performance reviews, and document storage—everything you need to streamline your HR processes.",
    },
    {
      q: "How do I get started on Hirely?",
      a: "Simply create a free account, add your team members, and choose the modules you want to use. Our onboarding team will guide you through the setup.",
    },
    {
      q: "Is the app suitable for small and medium-sized businesses?",
      a: "Yes. Hirely is built to scale from a handful of employees to growing teams, with flexible plans for every stage.",
    },
    {
      q: "Can I integrate this app with other tools we use?",
      a: "Hirely connects with all major accounting software, pension schemes, and popular productivity tools.",
    },
    {
      q: "How secure is our employee data on this platform?",
      a: "We use encrypted storage, role-based access, and regular backups to keep your employee data safe and compliant.",
    },
  ];

  return (
    <section className="section faq" id="pricing">
      <div className="container faq-layout">
        <Reveal className="faq-head">
          <h2 className="section-title">Frequently asked questions</h2>
          <TryButton light />
        </Reveal>

        <div className="faq-list">
          {items.map((item, i) => (
            <Reveal className={`faq-item ${open === i ? "open" : ""}`} key={item.q} delay={i * 45}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{item.q}</span>
                <img src={`${A}faq-arrow.svg`} alt="" />
              </button>
              <div className="faq-answer" id={`faq-answer-${i}`}>
                <div className="faq-answer-inner">
                  <div className="faq-answer-card">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta" id="contact">
      <div className="container">
        <div className="final-cta-card">
          <img className="cta-bg" src={`${A}cta-bg.png`} alt="" />
          <div className="cta-inner">
            <Reveal as="p" className="eyebrow">Sign up</Reveal>
            <Reveal as="h2" className="hero-title cta-title" delay={60}>
              Start building a better workflow
            </Reveal>
            <Reveal as="p" className="cta-sub" delay={120}>
              Simple payroll, integrated HR tools, and expert support, all in one place.
            </Reveal>
            <Reveal className="cta-actions" delay={180}>
              <TryButton white noArrow className="btn-final-cta" href="#top">Try Hirely for free</TryButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState("");

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <a className="brand" href="#top"><img src={`${A}logo.svg`} alt="Hirely" /></a>
          <p className="footer-label footer-email-label">Email</p>
          <a className="footer-link" href="mailto:support@onixtheme.com">support@onixtheme.com</a>
        </div>

        <div className="footer-col">
          <p className="footer-label">Pages</p>
          <a className="footer-link" href="#features">Features</a>
          <a className="footer-link" href="#company">Company</a>
          <a className="footer-link" href="#resources">Article</a>
          <a className="footer-link" href="#resources">Article Single</a>
          <a className="footer-link" href="#pricing">Pricing</a>
        </div>

        <div className="footer-col">
          <p className="footer-label">Utility</p>
          <a className="footer-link" href="#top">404</a>
          <p className="footer-label spacer">Policy</p>
          <a className="footer-link" href="#top">Privacy Policy</a>
          <a className="footer-link" href="#top">Terms &amp; Conditions</a>
        </div>

        <div className="footer-col newsletter">
          <p className="footer-newsletter-title">Newsletter</p>
          <form
            className="subscribe"
            onSubmit={(e) => {
              e.preventDefault();
              setNewsletterMessage("Newsletter signup is not connected in this demo.");
            }}
          >
            <input type="email" placeholder="Email" aria-label="Email" required />
            <button type="submit">Subscribe</button>
          </form>
          {newsletterMessage && (
            <p className="newsletter-message" role="status" aria-live="polite">{newsletterMessage}</p>
          )}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © Copyright 2025 | Design &amp; Developed By{" "}
          <a href="https://onixtheme.com">Onixtheme</a> -{" "}
          <a href="https://onixtheme.com/terms-of-service">License</a> | Powered By{" "}
          <a href="https://www.framer.com/?via=onixtheme">Framer</a>
        </p>
      </div>
    </footer>
  );
}

function FloatingBadges() {
  return (
    <div className="floating-badges" aria-label="Template quick actions">
      <a className="purchase-badge" href="#pricing">
        PURCHASE NOW
      </a>
      <a
        className="framer-badge"
        href="https://www.framer.com"
        target="_blank"
        rel="noreferrer"
      >
        <svg className="framer-mark" viewBox="0 0 14 14" width="12" height="12" aria-hidden="true">
          <path d="M2.5 1h9v4H7l4.5 4.5H7V13L2.5 8.5h4L2.5 5z" fill="currentColor" />
        </svg>
        <span>Made in Framer</span>
      </a>
    </div>
  );
}

/* ---------- app ---------- */

export default function App() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const revealElement = (el) => {
      el.setAttribute("data-revealed", "true");
    };

    const revealInOrAboveViewport = () => {
      const limit = (window.innerHeight || 900) + 140;
      els.forEach((el) => {
        if (el.getAttribute("data-revealed") === "true") return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          revealElement(el);
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "140px 0px 140px 0px" }
    );
    els.forEach((el) => io.observe(el));

    const onAnchorClick = (e) => {
      const anchor = e.target.closest("a[href^='#']");
      if (!anchor) return;
      const id = anchor.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        target.querySelectorAll(".reveal").forEach(revealElement);
      }
      window.setTimeout(revealInOrAboveViewport, 120);
      window.setTimeout(revealInOrAboveViewport, 450);
    };

    revealInOrAboveViewport();
    window.addEventListener("scroll", revealInOrAboveViewport, { passive: true });
    window.addEventListener("hashchange", revealInOrAboveViewport);
    document.addEventListener("click", onAnchorClick);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", revealInOrAboveViewport);
      window.removeEventListener("hashchange", revealInOrAboveViewport);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return (
    <div className="app-shell">
      <Nav />
      <main>
        <Hero />
        <Benefits />
        <KeyFeatures />
        <Testimonial />
        <AppSection />
        <ExtraFeatures />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingBadges />
    </div>
  );
}
