"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, projects } from "../data/portfolio";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104303_0c6d60b2-9353-408e-9449-585108a22fb5.mp4";
const POSTER_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/130837c4-0244-4f37-9c61-8d801d93fd29.jpg";

const services = [
  {
    title: "Web Development",
    desc: "Fast, scalable websites and web apps built to convert visitors into customers.",
  },
  {
    title: "Mobile App Development",
    desc: "Polished iOS and Android experiences designed for performance and growth.",
  },
  {
    title: "UI/UX Design",
    desc: "User-centered interfaces that look premium and feel effortless to use.",
  },
  {
    title: "SEO",
    desc: "Search strategies that improve visibility and bring qualified traffic.",
  },
  {
    title: "Social Media Marketing",
    desc: "Brand storytelling and campaigns that build trust and engagement.",
  },
  {
    title: "Meta & Google Ads",
    desc: "Data-driven ad campaigns focused on leads, sales, and measurable ROI.",
  },
];

export default function DiggitaleSite() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const q = window.matchMedia?.("(prefers-reduced-motion:reduce)");
    const v = document.querySelector<HTMLVideoElement>("video.art");
    if (!q || !v) return;
    const sync = () => {
      if (q.matches) v.pause();
      else {
        const p = v.play();
        if (p) p.catch(() => {});
      }
    };
    sync();
    if (q.addEventListener) q.addEventListener("change", sync);
    else (q as any).addListener?.(sync);
    return () => {
      if (q.removeEventListener) q.removeEventListener("change", sync);
      else (q as any).removeListener?.(sync);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const active = useMemo(
    () => categories.find((c) => c.id === activeCategory) || null,
    [activeCategory]
  );
  const visibleProjects = useMemo(
    () => (activeCategory ? projects.filter((p) => p.category === activeCategory) : []),
    [activeCategory]
  );

  const scrollToId = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToId("home"); }}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 23 17">
              <path d="M8.15 0.9 L4.55 0.9 L0.5 9.3 L4.1 9.3 Z" />
              <path d="M17.0 0 L13.4 0 L6.15 16.4 L9.75 16.4 Z" />
              <path d="M22.9 0 L19.3 0 L15.0 7.6 L18.6 7.6 Z" />
              <path d="M22.6 6.9 L19.0 6.9 L14.05 16.4 L17.65 16.4 Z" />
            </svg>
          </span>
          <span className="brand-name">DIGGITALE</span>
        </a>

        <button
          className={`burger ${menuOpen ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <a href="#services" onClick={(e) => { e.preventDefault(); scrollToId("services"); }}>Services</a>
          <a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToId("portfolio"); }}>Portfolio</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Contact</a>
          <a className="nav-cta" href="mailto:Info@digggitale.com">Let&apos;s Talk</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <video className="art" autoPlay muted loop playsInline preload="auto" aria-hidden="true" poster={POSTER_URL} src={VIDEO_URL} />
          <div className="veil" />
          <div className="hero-inner">
            <p className="eyebrow">Digital Agency for Ambitious Brands</p>
            <h1>
              <span>We Build Digital Products</span>
              <span>That Help Businesses Grow.</span>
            </h1>
            <p className="lead">
              Diggitale crafts premium web, mobile, and app experiences — backed by UI/UX, SEO, social media,
              Meta and Google Ads to turn your vision into measurable growth.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToId("portfolio"); }}>
                View Our Work
              </a>
              <a className="btn ghost" href="mailto:Sale@digggitalw.com">Get a Quote</a>
            </div>
            <div className="hero-stats">
              <div><strong>Web • App • Mobile</strong><span>End-to-end development</span></div>
              <div><strong>SEO & Ads</strong><span>Growth-focused marketing</span></div>
              <div><strong>UI/UX</strong><span>Premium user experiences</span></div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Services</p>
              <h2>Everything you need to grow digitally.</h2>
              <p>From idea to launch and beyond, we provide the strategy, design, development, and marketing your business needs.</p>
            </div>
            <div className="services-grid">
              {services.map((s) => (
                <article className="card service-card" key={s.title}>
                  <div className="service-dot" aria-hidden="true" />
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="portfolio">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Portfolio</p>
              <h2>Work across industries and platforms.</h2>
              <p>Explore by category. Click a category to see the projects we&apos;ve delivered — and we can add more anytime.</p>
            </div>

            <div className="category-grid">
              {categories.map((c) => {
                const count = projects.filter((p) => p.category === c.id).length;
                const isActive = c.id === activeCategory;
                return (
                  <button
                    key={c.id}
                    className={`card category-card ${isActive ? "active" : ""}`}
                    onClick={() => setActiveCategory((prev) => (prev === c.id ? null : c.id))}
                    aria-pressed={isActive}
                  >
                    <div className="category-top">
                      <h3>{c.label}</h3>
                      <span className="count">{count}</span>
                    </div>
                    <p>{c.description}</p>
                    <span className="category-link">{isActive ? "Hide projects" : "View projects"}</span>
                  </button>
                );
              })}
            </div>

            <div className="projects-panel">
              {active ? (
                <>
                  <div className="projects-head">
                    <div>
                      <p className="eyebrow">{active.label}</p>
                      <h3>{active.label} Projects</h3>
                    </div>
                    <button className="btn ghost small" onClick={() => setActiveCategory(null)}>Close</button>
                  </div>
                  <div className="projects-grid">
                    {visibleProjects.map((p) => (
                      <article className="card project-card" key={p.id}>
                        <div className="project-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.image} alt={p.title} loading="lazy" />
                        </div>
                        <div className="project-body">
                          <h4>{p.title}</h4>
                          <p>{p.description}</p>
                          <div className="project-actions">
                            {p.url && (
                              <a className="btn primary small" href={p.url} target="_blank" rel="noopener noreferrer">
                                {p.ctaLabel || "View Live"}
                              </a>
                            )}
                            {p.video && (
                              <a className="btn ghost small" href={p.video} target="_blank" rel="noopener noreferrer">
                                Watch Video
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <div className="projects-empty card">
                  <p className="eyebrow">Project Gallery</p>
                  <h3>Select a category to view projects</h3>
                  <p>Each category opens its own project list, making it easy to add more work as your portfolio grows.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s build something exceptional.</h2>
              <p className="contact-copy">
                Whether you need a website, mobile app, e-commerce store, or a growth campaign — Diggitale is ready to help your business stand out.
              </p>
              <div className="contact-actions">
                <a className="btn primary" href="mailto:Info@digggitale.com">Email Us</a>
                <a className="btn ghost" href="tel:+923072793796">Call +92 307 2793796</a>
              </div>
            </div>
            <div className="card contact-card">
              <div className="contact-item">
                <span className="label">Agency</span>
                <strong>Diggitale</strong>
              </div>
              <div className="contact-item">
                <span className="label">General Inquiries</span>
                <a href="mailto:Info@digggitale.com">Info@digggitale.com</a>
              </div>
              <div className="contact-item">
                <span className="label">Pricing / Sales</span>
                <a href="mailto:Sale@digggitalw.com">Sale@digggitalw.com</a>
              </div>
              <div className="contact-item">
                <span className="label">Phone</span>
                <a href="tel:+923072793796">+92 307 2793796</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand footer-brand">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 23 17"><path d="M8.15 0.9 L4.55 0.9 L0.5 9.3 L4.1 9.3 Z" /><path d="M17.0 0 L13.4 0 L6.15 16.4 L9.75 16.4 Z" /><path d="M22.9 0 L19.3 0 L15.0 7.6 L18.6 7.6 Z" /><path d="M22.6 6.9 L19.0 6.9 L14.05 16.4 L17.65 16.4 Z" /></svg>
              </span>
              <span className="brand-name">DIGGITALE</span>
            </div>
            <p>Software services, design, and digital marketing to help businesses grow.</p>
          </div>
          <div className="footer-links">
            <a href="mailto:Info@digggitale.com">Info@digggitale.com</a>
            <a href="mailto:Sale@digggitalw.com">Sale@digggitalw.com</a>
            <a href="tel:+923072793796">+92 307 2793796</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
