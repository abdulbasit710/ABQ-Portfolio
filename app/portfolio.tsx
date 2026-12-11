"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Hero from "./Hero";
import ScrollServices from "./ScrollServices";
import TechnologyTabs from "./TechnologyTabs";
import SiteFooter from "./SiteFooter";
import ContactForm from "./ContactForm";
import RouteScroll from "./RouteScroll";
import IntroductionTrail from "./IntroductionTrail";
import ProjectVisual from "./ProjectVisual";
import { usePathname } from "next/navigation";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { profile, projects, services, Project } from "../content";

const nav = [
  ["Work", "/works/"],
  ["About", "/about/"],
  ["Services", "/services/"],
  ["Contact", "/contact/"],
];
function Pill({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link className={"pill " + (dark ? "dark" : "")} href={href}>
      {children}
      <span className="pill-icon">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false),
    [open, setOpen] = useState(false),
    [drop, setDrop] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 400);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDrop(false);
      }
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  return (
    <header
      className={
        "floating-header " + (scrolled || pathname !== "/" ? "visible" : "")
      }
    >
      <Link className="brand" href="/">
        AB<span>Q.</span>
        <small>Abdul Basit Qureshi</small>
      </Link>
      <span className="header-status">
        <i /> Available for projects
      </span>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {nav.map(([label, href]) =>
          label === "Services" ? (
            <div
              className="nav-drop"
              key={href}
              onMouseEnter={() => setDrop(true)}
              onMouseLeave={() => setDrop(false)}
            >
              <Link href={href}>{label}</Link>
              <button
                aria-label="Toggle services menu"
                aria-expanded={drop}
                onClick={() => setDrop(!drop)}
              >
                <ChevronDown size={13} />
              </button>
              {drop && (
                <div className="dropdown">
                  {services.map((s) => (
                    <Link
                      onClick={() => setDrop(false)}
                      key={s.id}
                      href={"/services/#" + s.id}
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link key={href} href={href}>
              {label}
            </Link>
          ),
        )}
      </nav>
      <Pill href="/contact/">Start a project</Pill>
      <button
        className="mobile-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map(([label, href]) => (
            <Link onClick={() => setOpen(false)} key={href} href={href}>
              {label}
              <ArrowUpRight />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
function Footer() {
  return (
    <>
      <section className="closing">
        <div>
          <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
          <h2>
            Let’s build something <em>worth visiting.</em>
          </h2>
          <Pill dark href="/contact/">
            Start a project
          </Pill>
          <div className="closing-meta">
            Available for new projects · Working worldwide
          </div>
        </div>
        <img src={profile.hero} alt="Portrait of Abdul Basit Qureshi" />
      </section>
      <SiteFooter />
    </>
  );
}
function Home() {
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce), (max-width: 800px)").matches
    )
      return;
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".project-card"),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const progress = Math.max(
          0,
          Math.min(
            1,
            (innerHeight - next.getBoundingClientRect().top) /
              (innerHeight * 0.8),
          ),
        );
        card.style.transform = `scale(${1 - progress * 0.045})`;
        card.style.opacity = String(1 - progress * 0.16);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <Hero />
      <div className="page-pad">
        <IntroductionTrail>
          <span className="eyebrow">01 / INTRODUCTION</span>
          <h2>
            A website is often the <em>first conversation</em> with your
            audience. Let’s make it count.
          </h2>
          <div className="badge-row">
            {[
              "React",
              "WordPress",
              "Node.js",
              "Figma",
              "GSAP",
              "E-commerce",
            ].map((x) => (
              <span key={x}>
                {x}
                <ArrowUpRight size={13} />
              </span>
            ))}
          </div>
          <div className="intro-grid">
            {[
              [
                "Design with purpose",
                "Clear structure, strong visuals, and an interface that feels natural to use.",
              ],
              [
                "Build with care",
                "Responsive React and WordPress work shaped for performance and maintainability.",
              ],
              [
                "Support beyond launch",
                "Updates, hosting, troubleshooting, and the details that keep a website running.",
              ],
            ].map(([h, p], i) => (
              <div key={h}>
                <span className="eyebrow">0{i + 1} / 03</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </IntroductionTrail>
        <section className="selected section-space">
          <div className="section-title">
            <span className="eyebrow">02 / SELECTED WORK</span>
            <h2>
              Work that <em>speaks</em>
              <br />
              for itself.
            </h2>
            <p>Selected websites and digital experiences I’ve worked on.</p>
          </div>
          <div className="stack">
            {projects.slice(0, 7).map((p, i) => (
              <article
                className="project-card"
                key={p.slug}
                style={{ top: `${90 + i * 7}px` }}
              >
                <div className="project-copy">
                  <div className="card-top">
                    <span>0{i + 1} / 07</span>
                    <span>
                      {p.platform} · {p.category}
                    </span>
                  </div>
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="card-foot">
                    <span>VIEW PROJECT</span>
                    <Pill dark href={"/works/" + p.slug + "/"}>
                      Case study
                    </Pill>
                  </div>
                </div>
                <Link
                  href={"/works/" + p.slug + "/"}
                  aria-label={"View " + p.name + " project"}
                  className="project-visual"
                >
                  <ProjectVisual project={p} number={i + 1} />
                  <span className="view-case">View case ↗</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="center-action">
            <Pill href="/works/">Explore all projects</Pill>
          </div>
        </section>
        <section className="services-preview section-space">
          <div className="section-title">
            <span className="eyebrow">03 / WHAT I DO</span>
            <h2>
              From first idea
              <br />
              to <em>final launch.</em>
            </h2>
            <p>One partner across design, development, and ongoing care.</p>
          </div>
          <ScrollServices />
        </section>
        <TechnologyTabs />
        <section className="about-preview section-space">
          <div className="about-photo">
            <img
              src={profile.studio}
              alt="Abdul Basit Qureshi at a desk"
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <span className="eyebrow">05 / A BIT ABOUT ME</span>
            <h2>
              Curious by design. <em>Practical</em> by nature.
            </h2>
            <p>
              I’m Abdul Basit Qureshi, a full stack developer with 2 years and 6
              months of professional experience. I build responsive websites and
              web applications, and I enjoy turning a good idea into a polished
              live product.
            </p>
            <Pill href="/about/">More about me</Pill>
          </div>
        </section>
        <section className="resume section-space">
          <div className="section-title">
            <span className="eyebrow">06 / EXPERIENCE</span>
            <h2>
              The work behind
              <br />
              the <em>work.</em>
            </h2>
          </div>
          <div className="resume-layout">
            <div>
              <p>
                From React and WordPress development to hosting and technical
                support, I work across the full life of a website.
              </p>
              <div className="resume-actions">
                <a href={profile.cv} download>
                  Download CV <Download size={17} />
                </a>
                <a href={profile.cv} target="_blank">
                  View PDF <ExternalLink size={17} />
                </a>
              </div>
            </div>
            <div className="resume-rows">
              <h3>Experience</h3>
              <div>
                <b>Full Stack Developer</b>
                <span>Prislogics Marketing Management LLC · 2 years</span>
              </div>
              <div>
                <b>Web Developer</b>
                <span>Awesome Marketing LLC · 6 months</span>
              </div>
              <h3>Education</h3>
              <div>
                <b>BS Computer Science</b>
                <span>Iqra University, M9 Campus · In progress</span>
              </div>
              <div>
                <b>HDSE Software Engineering Diploma</b>
                <span>Aptech · Two-year diploma</span>
              </div>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}
function Works() {
  const [filter, setFilter] = useState("All"),
    [mode, setMode] = useState<"Grid" | "Index">("Grid");
  const cats = ["All", "React", "WordPress"];
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.platform === filter);
  return (
    <>
      <main className="inner-page works-page">
        <div className="page-heading">
          <span className="eyebrow">SELECTED PROJECTS / 2024—2026</span>
          <h1>
            Work <sup>({projects.length.toString().padStart(2, "0")})</sup>
          </h1>
          <div>
            <p>
              Websites for businesses, creators, and professionals, built with
              the tools that fit the project.
            </p>
            <Pill href="/contact/">Talk about your project</Pill>
          </div>
        </div>
        <div className="filter-bar">
          <div className="filters">
            <span className="eyebrow">PLATFORM</span>
            {cats.map((c) => (
              <button
                key={c}
                className={filter === c ? "selected" : ""}
                onClick={() => setFilter(c)}
              >
                {c}{" "}
                <small>
                  {c === "All"
                    ? projects.length
                    : projects.filter((p) => p.platform === c).length}
                </small>
              </button>
            ))}
          </div>
          <div className="view-switch">
            <button
              className={mode === "Grid" ? "selected" : ""}
              onClick={() => setMode("Grid")}
            >
              Grid
            </button>
            <button
              className={mode === "Index" ? "selected" : ""}
              onClick={() => setMode("Index")}
            >
              Index
            </button>
          </div>
        </div>
        <div className={mode === "Grid" ? "works-grid" : "works-index"}>
          {visible.map((p, i) => (
            <Link
              className="work-item"
              key={p.slug}
              href={"/works/" + p.slug + "/"}
            >
              <ProjectVisual project={p} number={projects.indexOf(p) + 1} />
              <div className="work-meta">
                <div>
                  <h2>{p.name}</h2>
                  <span>
                    {p.platform} · {p.category}
                  </span>
                </div>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
function Detail({ slug }: { slug: string }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p)
    return (
      <main className="inner-page">
        <h1>Project not found</h1>
        <Pill href="/works/">All work</Pill>
      </main>
    );
  const next = projects[(i + 1) % projects.length];
  return (
    <>
      <main className="inner-page detail">
        <div className="detail-head">
          <Link href="/works/">
            <ArrowLeft size={17} /> All work
          </Link>
          <span className="eyebrow">
            PROJECT {String(i + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <h1>{p.name}</h1>
        <div className="detail-lead">
          <p>{p.description}</p>
          <span>
            {p.platform}
            <br />
            {p.category}
          </span>
        </div>
        <ProjectVisual project={p} number={i + 1} />
        <div className="detail-facts">
          {[
            ["Project", p.name],
            ["Role", "Web development"],
            ["Platform", p.platform],
            ["Type", p.category],
          ].map(([a, b]) => (
            <div key={a}>
              <small>{a}</small>
              <b>{b}</b>
            </div>
          ))}
          <a href={p.url} target="_blank" rel="noreferrer">
            Visit live site <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="detail-block">
          <span className="eyebrow">THE BRIEF</span>
          <h2>A digital home with clarity at its core.</h2>
          <p>
            This project is part of my selected work. The live website is linked
            above. Specific client goals, scope, and results are not included
            here because they have not been verified for publication.
          </p>
        </div>
        <div className="detail-showcase">
          <ProjectVisual project={p} variant="mobile" />
          <div>
            <span className="eyebrow">THE APPROACH</span>
            <h2>Built for real people on real screens.</h2>
            <p>
              The site brings together a responsive layout, a clear visual
              hierarchy, and an experience designed to work across devices.
            </p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
        <Link href={"/works/" + next.slug + "/"} className="next-project">
          <span>NEXT PROJECT</span>
          <strong>{next.name}</strong>
          <ArrowUpRight />
        </Link>
      </main>
      <Footer />
    </>
  );
}
function About() {
  return (
    <>
      <main className="inner-page about-page">
        <div className="page-heading">
          <span className="eyebrow">ABOUT / ABDUL BASIT QURESHI</span>
          <h1>
            I design and build <em>for the web.</em>
          </h1>
          <div>
            <p>
              I’m a full stack developer who enjoys the space where good design
              meets dependable code.
            </p>
            <Pill href="/contact/">Start a project</Pill>
          </div>
        </div>
        <div className="about-hero">
          <img
            src={profile.studio}
            alt="Abdul Basit Qureshi in a warm studio"
          />
          <div>
            <span className="eyebrow">THE SHORT VERSION</span>
            <h2>One person, from concept to launch.</h2>
            <p>
              I have 2 years and 6 months of professional experience building
              and maintaining responsive websites and web applications. My work
              spans React, PHP, WordPress, backend development, databases, and
              deployment.
            </p>
            <p>
              I’m currently pursuing a BS in Computer Science at Iqra
              University, M9 Campus. I also completed a two-year HDSE Software
              Engineering diploma at Aptech.
            </p>
            <div className="about-stats">
              <div>
                <b>2.5</b>
                <span>Years of experience</span>
              </div>
              <div>
                <b>08</b>
                <span>Selected projects here</span>
              </div>
            </div>
          </div>
        </div>
        <section className="section-space">
          <div className="section-title">
            <span className="eyebrow">HOW I WORK</span>
            <h2>
              The details <em>matter.</em>
            </h2>
          </div>
          <div className="principles">
            {[
              [
                "01",
                "Start with the goal",
                "Understand the audience and what the site needs to achieve.",
              ],
              [
                "02",
                "Design for clarity",
                "Make every screen easy to navigate and enjoyable to use.",
              ],
              [
                "03",
                "Build responsibly",
                "Create responsive, maintainable work with careful attention to detail.",
              ],
              [
                "04",
                "Stay involved",
                "Support the site through launch, updates, and real-world use.",
              ],
            ].map(([n, h, p]) => (
              <div key={n}>
                <span>{n}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="tools-section">
          <span className="eyebrow">TOOLS & PRACTICE</span>
          <h2>Design, code, and everything between.</h2>
          <div className="badge-row">
            {[
              "Figma",
              "Photoshop",
              "React",
              "GSAP",
              "Node.js",
              "PHP",
              "Django",
              "SQL",
              "Firebase",
              "WordPress",
              "Elementor",
              "Envato",
              "Vercel",
            ].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function ServicesPage() {
  return (
    <>
      <main className="inner-page services-page">
        <div className="page-heading">
          <span className="eyebrow">SERVICES / FROM IDEA TO LAUNCH</span>
          <h1>
            Five ways I can <em>help.</em>
          </h1>
          <div>
            <p>
              Design, development, e-commerce, and support for a website that
              works in the real world.
            </p>
            <Pill href="/contact/">Start a project</Pill>
          </div>
        </div>
        <div className="service-anchor-list">
          {services.map((s, i) => (
            <a key={s.id} href={"#" + s.id}>
              <span>0{i + 1}</span>
              {s.name}
              <ArrowDownRight />
            </a>
          ))}
        </div>
        <ScrollServices />
        <TechnologyTabs />

      </main>
      <Footer />
    </>
  );
}
function Contact() {
  return (
    <>
      <main className="inner-page contact-page">
        <div className="page-heading">
          <span className="eyebrow">CONTACT / LET?S TALK</span>
          <h1>Let?s build<br /><em>your next idea.</em></h1>
          <div><p>Have a website in mind? Share your details and let?s start the conversation.</p><a className="contact-email" href={"mailto:" + profile.email}>{profile.email} ?</a></div>
        </div>
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-aside">
            <div>
              <span className="eyebrow">DIRECT CONTACT</span>
              <h3>Prefer email?</h3>
              <a href={"mailto:" + profile.email}>{profile.email} ↗</a>
            </div>
            <div>
              <span className="eyebrow">WHERE</span>
              <p>Pakistan · Working with clients worldwide</p>
            </div>
            <div>
              <span className="eyebrow">WHAT HAPPENS NEXT</span>
              <ol>
                <li>
                  <b>I read your note</b>
                  <span>I review the project details you send.</span>
                </li>
                <li>
                  <b>We talk through it</b>
                  <span>We clarify the goals, scope, and timeline.</span>
                </li>
                <li>
                  <b>You get a plan</b>
                  <span>I share the next steps and an estimate.</span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
function Legal({ type }: { type: "privacy" | "terms" }) {
  return (
    <>
      <main className="inner-page legal">
        <span className="eyebrow">DRAFT / PLEASE REVIEW BEFORE PUBLISHING</span>
        <h1>{type === "privacy" ? "Privacy policy" : "Terms of use"}</h1>
        {type === "privacy" ? (
          <>
            <p>
              This draft describes how this portfolio site handles information.
              Replace it with a reviewed policy before using a production
              contact service.
            </p>
            <h2>Information you provide</h2>
            <p>
              The project enquiry opens an email draft on your device. This site
              does not submit or store the form contents. If you send the email,
              your email provider and mine process that message.
            </p>
            <h2>External links</h2>
            <p>
              Project, GitHub, and LinkedIn links take you to third-party sites
              with their own privacy practices.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about this page can be sent to{" "}
              <a href={"mailto:" + profile.email}>{profile.email}</a>.
            </p>
          </>
        ) : (
          <>
            <p>
              This is draft information for this portfolio and should be
              reviewed before publication.
            </p>
            <h2>Portfolio content</h2>
            <p>
              Project links and descriptions are provided for general
              information. External sites are operated by their respective
              owners.
            </p>
            <h2>Use of this site</h2>
            <p>
              You may browse this site and contact me about potential work.
              Please do not misuse the site or reproduce its content without
              permission.
            </p>
            <h2>Contact</h2>
            <p>
              For questions, email{" "}
              <a href={"mailto:" + profile.email}>{profile.email}</a>.
            </p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
export default function Portfolio() {
  const path = usePathname();
  let page;
  if (path.startsWith("/works/") && path.split("/").filter(Boolean).length > 1)
    page = <Detail slug={path.split("/")[2]} />;
  else if (path.startsWith("/works")) page = <Works />;
  else if (path.startsWith("/about")) page = <About />;
  else if (path.startsWith("/services")) page = <ServicesPage />;
  else if (path.startsWith("/contact")) page = <Contact />;
  else if (path.startsWith("/privacy-policy")) page = <Legal type="privacy" />;
  else if (path.startsWith("/terms")) page = <Legal type="terms" />;
  else page = <Home />;
  return (
    <>
      <RouteScroll />
      <Header />
      {page}
    </>
  );
}
