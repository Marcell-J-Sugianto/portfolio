import Head from "next/head";
import { useEffect, useRef } from "react";

import CoastalScenery from "@/components/CoastalScenery";
import ExperienceEntry from "@/components/ExperienceEntry";
import IconButton from "@/components/IconButton";
import NavLink from "@/components/NavLink";
import ProjectEntry from "@/components/ProjectEntry";
import StackSection from "@/components/StackSection";
import ThemeToggle from "@/components/ThemeToggle";
import styles from "@/styles/Home.module.css";
import { useTheme } from "@/theme/ThemeContext";

const sections = [
  { id: "welcome", title: "Welcome" },
  { id: "stack", title: "My Stack" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
];

const stack = [
  { title: "Frameworks & libraries", tools: [
    { name: "React", icon: "skill-icons--react" },
    { name: "Next.js", icon: "skill-icons--nextjs" },
    { name: "Express.js", icon: "skill-icons--expressjs" },
    { name: "Tailwind CSS", icon: "skill-icons--tailwindcss" },
  ] },
  { title: "Cloud & databases", tools: [
    { name: "AWS", icon: "skill-icons--aws" },
    { name: "DynamoDB", icon: "skill-icons--dynamodb" },
    { name: "MySQL", icon: "skill-icons--mysql" },
    { name: "MSSQL", icon: "mssql" },
  ] },
  { title: "DevOps", tools: [
    { name: "Ansible", icon: "skill-icons--ansible" },
    { name: "Terraform", icon: "skill-icons--terraform" },
    { name: "Docker", icon: "skill-icons--docker" },
    { name: "GitHub Actions", icon: "skill-icons--githubactions" },
  ] },
  { title: "Tools", tools: [
    { name: "Figma", icon: "skill-icons--figma" },
    { name: "Claude", icon: "claude-ai-icon" },
    { name: "ChatGPT (Codex)", icon: "chatgpt" },
  ] },
  { title: "Other languages", tools: [
    { name: "Python", icon: "skill-icons--python" },
    { name: "Java", icon: "skill-icons--java" },
    { name: "C#", icon: "skill-icons--cs" },
  ] },
];

const milestones: { date: string; title: string; organisation: string; description: string; image?: { src: string; alt: string }; paired?: boolean; url?: string }[] = [
  {
    date: "2026",
    title: "UX Designer",
    organisation: "RMIT × Telstra muru-D",
    description: "Helped design an internal tool that takes an idea from evaluation to an early HTML prototype.",
    url: "https://lnkd.in/p/gGB7yZXU",
  },
  {
    date: "Since 2025",
    title: "RMIT Peer Mentor",
    organisation: "RMIT University",
    description: "Helping students with Web Programming A, Programming A and Database Concepts A.",
    url: "https://lnkd.in/p/gJt5dn9M"
  },
  {
    date: "2025",
    title: "2nd place nationally",
    organisation: "WorldSkills Australia",
    description: "National Web Design & Development Competition, representing Team Victoria.",
    image: { src: "/experience/2025_national.jpeg", alt: "WorldSkills Australia national competition, 2025" },
    url: "https://lnkd.in/p/gFEff_PS",
    paired: true,
  },
  {
    date: "2024",
    title: "3rd place regionally",
    organisation: "WorldSkills Australia",
    description: "Regional Web Design & Development Competition.",
    image: { src: "/experience/2024_regional.jpeg", alt: "WorldSkills Australia regional competition, 2024" },
    url: "https://www.worldskills.org.au/programs/regional-competitions/",
    paired: true,
  },
];

const projects = [
  {
    title: "Portfolio Website",
    description: "My personal site for sharing what I’ve built, the tools I use and the work I’ve been part of.",
    image: {
      src: "/projects-light/portfolio.png",
      darkSrc: "/projects-dark/portfolio.png",
      alt: "A screenshot of Marcell JS' portfolio site, showing the Hero Section which has an animated beach scene and a text that says \"Marcell JS. Web developer in Melbourne\"",
      width: 2559,
      height: 1599,
    },
    liveSiteUrl: "https://portfolio.marcell-js.com",
    githubRepoUrl: "https://github.com/Marcell-J-Sugianto/portfolio",
  },
];

function HeaderLink({ href, label }: { href: string; label: string }) {
  return (
    <a className={styles.headerLink} href={href}>
      <span>{label}</span>
      <span className={styles.sandText} aria-hidden="true">{label}</span>
    </a>
  );
}

function darkBandMask(top: number, bottom: number) {
  return `linear-gradient(
    to bottom,
    transparent calc(${top}px - var(--nav-fade-edge)),
    var(--mask-8) calc(${top}px - var(--nav-fade-outer)),
    var(--mask-25) calc(${top}px - var(--nav-fade-inner)),
    var(--mask-50) ${top}px,
    var(--mask-75) calc(${top}px + var(--nav-fade-inner)),
    var(--mask-92) calc(${top}px + var(--nav-fade-outer)),
    var(--mask-solid) calc(${top}px + var(--nav-fade-edge)) calc(${bottom}px - var(--nav-fade-edge)),
    var(--mask-92) calc(${bottom}px - var(--nav-fade-outer)),
    var(--mask-75) calc(${bottom}px - var(--nav-fade-inner)),
    var(--mask-50) ${bottom}px,
    var(--mask-25) calc(${bottom}px + var(--nav-fade-inner)),
    var(--mask-8) calc(${bottom}px + var(--nav-fade-outer)),
    transparent calc(${bottom}px + var(--nav-fade-edge))
  )`;
}

export default function Home() {
  const { theme } = useTheme();
  const headerRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const main = mainRef.current;
    if (!header || !main) return;

    // Extend the hero behind the header, including when the navigation wraps.
    const updateHeroOverlap = () => {
      main.style.setProperty("--hero-header-height", `${header.getBoundingClientRect().height}px`);
    };

    const controls = header.querySelectorAll<HTMLElement>("a, button");
    const darkBands = document.querySelectorAll("[data-nav-dark]");
    let frame = 0;

    function updateHeader() {
      frame = 0;
      if (!header) return;

      const scrolled = window.scrollY > 0;
      header.toggleAttribute("data-scrolled", scrolled);
      if (!scrolled) return;

      const { top, height } = header.getBoundingClientRect();
      const masks = Array.from(darkBands, (band) => {
        const bounds = band.getBoundingClientRect();
        return darkBandMask(bounds.top - top, bounds.bottom - top);
      });
      const offsets = Array.from(controls, (control) => top - control.getBoundingClientRect().top);

      // Each control samples the same blurred section boundaries, even when the nav wraps.
      header.style.setProperty("--nav-band-mask", masks.join(", "));
      header.style.setProperty("--nav-mask-height", `${height}px`);
      controls.forEach((control, index) => {
        control.style.setProperty("--nav-mask-offset", `${offsets[index]}px`);
      });
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
    }

    const observer = new ResizeObserver((entries) => {
      if (entries.some(({ target }) => target === header)) updateHeroOverlap();
      scheduleUpdate();
    });
    observer.observe(header);
    observer.observe(main);
    darkBands.forEach((band) => observer.observe(band));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateHeroOverlap();
    updateHeader();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Marcell JS | Portfolio</title>
        <meta name="description" content="The portfolio of Marcell JS, a web developer in Melbourne." />
      </Head>

      <a className={styles.skip} href="#main">Skip to content</a>

      <header ref={headerRef} className={styles.headerBar}>
        <div className={styles.shell + " " + styles.header}>
          <HeaderLink href="#welcome" label="Marcell JS" />
          <div className={styles.headerControls}>
            <nav aria-label="Portfolio sections">
              {sections.map(({ id, title }) => (
                <NavLink key={id} href={`#${id}`} label={title} />
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main ref={mainRef} id="main" tabIndex={-1}>
        <section id="welcome" aria-labelledby="welcome-title">
          <div className={styles.hero}>
            <CoastalScenery />
            <div className={styles.shell + " " + styles.heroCopy}>
              <h1 id="welcome-title">Marcell <em>JS.</em></h1>
              <p>Web developer in Melbourne</p>
            </div>
          </div>

          <div className={styles.shell + " " + styles.shoreNotes}>
            <div className={styles.welcomeCopy}>
              <p><b>Hi, My name is Marcell!</b></p>
              <p className={styles.availability}>
                <span>
                  <svg aria-hidden="true" viewBox="0 0 22 24" fill="none">
                    <path d="M11 2v15M9 4 2.8 16h6.1V4ZM13 7l5.3 9H13V7ZM2 19h18l-2.6 3H4.6L2 19Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
                  </svg>
                  Open to work
                </span>
              </p>
              <p>I studied IT at RMIT and plan to pursue a Master’s in AI. I’m confident in frontend and comfortable with backend, yet still eager to learn more.</p>
              <nav className={styles.welcomeContacts} aria-label="Welcome contact links">
                <IconButton href="mailto:marcelloesugianto@gmail.com" maskSrc="/icons/email.svg" label="Email" />
                <IconButton href="https://www.linkedin.com/in/marcell-sugianto-135a9a338/" maskSrc="/icons/linkedin.svg" label="LinkedIn" />
                <IconButton href="https://github.com/Marcell-J-Sugianto" maskSrc="/icons/github.svg" label="GitHub" />
              </nav>
              <a className={styles.cvLink} href="/cv/MarcellJoeSugianto_CV.pdf" download>Download CV</a>
            </div>
            <figure>
              <blockquote>“Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.”</blockquote>
              <figcaption>Colossians 3:23 (NIV)</figcaption>
            </figure>
          </div>
        </section>

        <section id="stack" className={styles.shell + " " + styles.section} aria-labelledby="stack-title">
          <h2 id="stack-title">My Stack</h2>
          <div className={styles.stackGroups}>
            {stack.map(({ title, tools }) => (
              <StackSection key={title} title={title} tools={tools} className={styles.stackGroup} />
            ))}
          </div>
        </section>

        <section id="experience" className={styles.band} aria-labelledby="experience-title" data-nav-dark>
          <div className={styles.shell + " " + styles.section}>
            <h2 id="experience-title">Experience</h2>
            <ExperienceEntry {...milestones[0]} />

            <ul className={styles.timeline} aria-label="Earlier experience">
              {milestones.slice(1).map(({ date, title, organisation, description, image, paired, url }) => (
                <li key={title} className={paired ? styles.timelineHalf : undefined}>
                  <ExperienceEntry date={date} title={title} organisation={organisation} description={description} image={image} url={url} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className={styles.shell + " " + styles.section} aria-labelledby="projects-title">
          <div className={styles.project}>
            <h2 id="projects-title">Projects</h2>
            {projects.map(({ image, ...project }) => (
              <ProjectEntry
                key={project.title}
                {...project}
                image={{ ...image, src: theme === "dark" ? image.darkSrc : image.src }}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.band} data-nav-dark>
        <div className={styles.shell + " " + styles.footer}>
          <div>
            <h2>Drop me a line.</h2>
            <nav aria-label="Contact">
              <NavLink href="mailto:marcelloesugianto@gmail.com" label="Email" />
              <NavLink href="https://github.com/Marcell-J-Sugianto" label="GitHub" />
              <NavLink href="https://www.linkedin.com/in/marcell-sugianto-135a9a338/" label="LinkedIn" />
            </nav>
          </div>
          <NavLink href="#welcome" label="Back to top" />
          <p className={styles.copyright}>© 2026 Marcell JS</p>
        </div>
      </footer>
    </>
  );
}

