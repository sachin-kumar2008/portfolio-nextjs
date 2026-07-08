import Image from "next/image";
import ContactForm from "../components/ContactForm";
import {
  Braces,
  Atom,
  Code2,
  Palette,
  Globe,
  GitBranch,
  Github,
  Gauge,
  Layout,
} from "lucide-react";

const TECH = [
  { name: "JavaScript", icon: Braces, bg: "bg-mustard" },
  { name: "React.js", icon: Atom, bg: "bg-teal" },
  { name: "HTML5", icon: Code2, bg: "bg-coral" },
  { name: "CSS3", icon: Palette, bg: "bg-mustard" },
  { name: "WordPress", icon: Globe, bg: "bg-teal" },
  { name: "Git", icon: GitBranch, bg: "bg-coral" },
  { name: "GitHub", icon: Github, bg: "bg-ink" },
  { name: "Performance", icon: Gauge, bg: "bg-mustard" },
  { name: "UI/UX", icon: Layout, bg: "bg-teal" },
];

const SOFT_SKILLS = [
  "Responsive Design",
  "Cross-Browser Compat.",
  "Problem-Solving",
  "Attention to Detail",
  "Team Collaboration",
  "Continuous Learning",
];

const PROJECTS = [
  {
    name: "bg-changer",
    desc: "A tiny playground for swapping background colors on the fly — built to get comfortable with DOM events and live style updates.",
    url: "https://my-bg-changer-omega.vercel.app/",
    rotate: "-rotate-2",
  },
  {
    name: "theme-changer",
    desc: "A light/dark switcher that remembers what you picked — my first real dive into state-driven UI.",
    url: "https://themechanger-nu.vercel.app/",
    rotate: "rotate-1",
  },
  {
    name: "todo-list",
    desc: "Add, check off, delete — the classic rite of passage. Clean CRUD interactions in plain JS.",
    url: "https://todo-list-red-tau.vercel.app/",
    rotate: "-rotate-1",
  },
];

function Squiggle() {
  return (
    <svg
      viewBox="0 0 400 24"
      className="w-full h-5 text-line"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 12 Q 20 2, 40 12 T 80 12 T 120 12 T 160 12 T 200 12 T 240 12 T 280 12 T 320 12 T 360 12 T 400 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionLabel({
  no,
  title,
  note,
}: {
  no: string;
  title: string;
  note: string;
}) {
  return (
    <div className="flex items-end justify-between mb-6 flex-wrap gap-2">
      <div className="flex items-baseline gap-3">
        <span className="font-hand text-2xl text-coral rotate-[-4deg] inline-block">
          {no}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold">{title}</h2>
      </div>
      <span className="font-hand text-lg text-muted rotate-[-1deg]">{note}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur bg-paper/85 border-b border-line">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#top" className="font-display font-extrabold text-lg tracking-tight">
            Sachin<span className="text-coral">.</span>
          </a>
          <nav className="hidden sm:flex items-center gap-6 font-medium text-sm text-muted">
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#experience" className="hover:text-ink transition-colors">Experience</a>
            <a href="#projects" className="hover:text-ink transition-colors">Projects</a>
            <a href="#education" className="hover:text-ink transition-colors">Education</a>
          </nav>
          <a
            href="mailto:imsachin0606@gmail.com"
            className="font-display font-semibold text-sm bg-ink text-paper px-4 py-2 rounded-full hover:bg-teal transition-colors"
          >
            Say hi
          </a>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section className="grid sm:grid-cols-[1.1fr_0.9fr] gap-10 sm:gap-6 items-center pt-14 sm:pt-20 pb-16">
          <div className="fade-up">
            <p className="font-hand text-xl text-teal rotate-[-1.5deg] inline-block mb-2">
              Hey, I&apos;m
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight">
              Sachin Kumar,
              <br />
              <span className="highlight">frontend developer</span>
              <br />
              from Shamli, UP.
            </h1>
            <p className="mt-6 text-muted text-lg max-w-md leading-relaxed">
              Final-year BCA student and Frontend Development Intern at{" "}
              <span className="highlight-teal font-medium text-ink">Softles</span>.
              I turn design mockups into fast, responsive websites with React,
              JavaScript and WordPress — and I&apos;m still hungry to learn more.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:imsachin0606@gmail.com"
                className="font-display font-semibold bg-teal text-paper px-6 py-3 rounded-full hover:bg-ink transition-colors"
              >
                Let&apos;s talk →
              </a>
              <a
                href="https://github.com/sachin-kumar2008"
                target="_blank"
                className="font-display font-semibold underline decoration-mustard decoration-4 underline-offset-4 hover:decoration-coral transition-colors"
              >
                See my code
              </a>
            </div>
          </div>

          <div className="relative fade-up justify-self-center" style={{ animationDelay: "0.1s" }}>
            <div className="relative w-64 sm:w-72 rotate-[-3deg] bg-card p-3 pb-10 shadow-[0_18px_35px_-15px_rgba(36,32,25,0.35)] border border-line">
              <span className="tape w-16 h-6 -top-3 left-8 -rotate-6" />
              <span className="tape w-12 h-6 -bottom-3 right-6 rotate-[10deg]" />
              <Image
                src="/profile.jpg"
                alt="Sachin Kumar"
                width={384}
                height={384}
                className="w-full h-auto grayscale-[15%] contrast-[1.05]"
                priority
              />
              <p className="font-hand text-center text-lg mt-3 text-ink/80">
                building things, one bug at a time
              </p>
            </div>
            <span className="absolute -z-10 -right-4 -top-6 font-hand text-mustard text-5xl rotate-12 select-none">
              ✦
            </span>
          </div>
        </section>

        <Squiggle />

        {/* About */}
        <section id="about" className="py-14 scroll-mt-20">
          <SectionLabel no="01" title="About me" note="a little context" />
          <p className="text-xl sm:text-2xl leading-relaxed font-display font-medium max-w-3xl">
            I&apos;m a motivated final-year{" "}
            <span className="highlight">BCA student</span> with hands-on
            experience in frontend development and WordPress. I like taking a
            rough idea and shaping it into a{" "}
            <span className="highlight-teal">functional, user-centric</span>{" "}
            website — pixel by pixel, commit by commit. Right now that means
            interning at Softles by day and expanding my skills by night.
          </p>
        </section>

        <Squiggle />

        {/* Experience */}
        <section id="experience" className="py-14 scroll-mt-20">
          <SectionLabel no="02" title="Experience" note="what I've been up to" />
          <div className="relative pl-8 sm:pl-10">
            <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-0.5 bg-line" />

            <div className="relative mb-10">
              <span className="absolute -left-8 sm:-left-10 top-1.5 h-4 w-4 rounded-full bg-teal ring-4 ring-paper" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display font-bold text-lg">
                  Frontend Development Intern
                </h3>
                <span className="font-hand text-teal text-lg">@ Softles</span>
                <span className="font-hand text-muted ml-auto">Jul 2025 — Present</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-muted max-w-2xl list-disc list-inside marker:text-coral">
                <li>Build and maintain responsive web apps with HTML, CSS, JavaScript and React</li>
                <li>Translate design mockups into pixel-perfect interfaces with the team</li>
                <li>Optimize performance and squash cross-browser quirks</li>
                <li>Customize WordPress sites with hand-built themes and plugins</li>
                <li>Take part in code reviews — clean, maintainable code over quick hacks</li>
              </ul>
            </div>

            <div className="relative">
              <span className="absolute -left-8 sm:-left-10 top-1.5 h-4 w-4 rounded-full bg-mustard ring-4 ring-paper" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display font-bold text-lg">Web Development</h3>
                <span className="font-hand text-teal text-lg">@ Softles, Shamli</span>
                <span className="font-hand text-muted ml-auto">May 2025 — Present</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-muted max-w-2xl list-disc list-inside marker:text-coral">
                <li>Developed responsive user interfaces with HTML, CSS, JavaScript and modern frameworks</li>
              </ul>
            </div>
          </div>
        </section>

        <Squiggle />

        {/* Skills */}
        <section id="skills" className="py-14 scroll-mt-20">
          <SectionLabel no="03" title="Skills" note="my toolbelt" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {TECH.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.name}
                  className="group flex flex-col items-center justify-center gap-3 bg-card border border-line rounded-xl py-6 px-3 shadow-[0_8px_16px_-10px_rgba(36,32,25,0.25)] hover:-translate-y-1 hover:shadow-[0_14px_22px_-10px_rgba(36,32,25,0.3)] transition-all"
                >
                  <span
                    className={`${t.bg} h-12 w-12 rounded-full flex items-center justify-center text-paper`}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <span className="font-display font-semibold text-sm text-center">
                    {t.name}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="font-hand text-lg text-muted mt-8 mb-3 rotate-[-1deg]">
            and I bring these to the table too —
          </p>
          <div className="flex flex-wrap gap-3">
            {SOFT_SKILLS.map((s, i) => {
              const border =
                i % 3 === 0
                  ? "border-mustard"
                  : i % 3 === 1
                  ? "border-teal"
                  : "border-coral";
              const rot = i % 3 === 0 ? "-rotate-1.5" : i % 3 === 1 ? "rotate-1.5" : "-rotate-2.5";
              return (
                <span
                  key={s}
                  className={`font-display text-sm font-semibold bg-card border-2 ${border} text-ink ${rot} px-3.5 py-1.5 rounded-md shadow-[2px_3px_0_0_rgba(36,32,25,0.08)] hover:rotate-0 transition-transform`}
                >
                  {s}
                </span>
              );
            })}
          </div>
        </section>

        <Squiggle />

        {/* Projects */}
        <section id="projects" className="py-14 scroll-mt-20">
          <SectionLabel no="04" title="Projects" note="things I've shipped" />
          <div className="grid sm:grid-cols-3 gap-8 pt-2">
            {PROJECTS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                className={`group block bg-card border border-line p-4 pb-5 shadow-[0_10px_20px_-12px_rgba(36,32,25,0.3)] ${p.rotate} hover:rotate-0 transition-transform`}
              >
                <div className="aspect-[4/3] bg-paper2 border border-line flex items-center justify-center mb-4">
                  <span className="font-display font-extrabold text-3xl text-line group-hover:text-mustard transition-colors">
                    {p.name.split("-")[0][0].toUpperCase()}
                  </span>
                </div>
                <p className="font-display font-bold">{p.name}</p>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{p.desc}</p>
                <p className="mt-3 font-hand text-teal text-lg group-hover:text-coral transition-colors">
                  take a look ↗
                </p>
              </a>
            ))}
          </div>
        </section>

        <Squiggle />

        {/* Education */}
        <section id="education" className="py-14 scroll-mt-20">
          <SectionLabel no="05" title="Education" note="how it started" />
          <div className="bg-card border border-line p-6 sm:p-8 max-w-2xl relative rotate-[-0.6deg] shadow-[0_10px_20px_-14px_rgba(36,32,25,0.3)]">
            <span className="tape w-16 h-6 -top-3 left-10 rotate-[-4deg]" />
            <h3 className="font-display font-bold text-xl">
              Bachelor of Computer Application (BCA)
            </h3>
            <p className="text-muted mt-1">ISBM University Chhattisgarh, Raipur</p>
            <p className="font-hand text-teal text-lg mt-2">
              Major: Computer Science · Expected 2026
            </p>
          </div>
        </section>

        <Squiggle />

        {/* Contact */}
        <section id="contact" className="py-16 scroll-mt-20 text-center">
          <p className="font-hand text-2xl text-coral rotate-[-1deg] inline-block mb-3">
            got a project in mind?
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold max-w-xl mx-auto leading-tight">
            Let&apos;s build something{" "}
            <span className="highlight">people actually enjoy using.</span>
          </h2>
          <div className="mt-10">
            <ContactForm />
          </div>

          <p className="font-hand text-muted text-lg mt-8">
            or reach me directly —
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:imsachin0606@gmail.com"
              className="font-display font-semibold bg-ink text-paper px-6 py-3 rounded-full hover:bg-teal transition-colors"
            >
              imsachin0606@gmail.com
            </a>
            <a
              href="tel:+919258508368"
              className="font-display font-semibold border-2 border-ink px-6 py-3 rounded-full hover:border-teal hover:text-teal transition-colors"
            >
              +91 92585 08368
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-5 font-medium text-sm text-muted">
            <a href="https://www.linkedin.com/in/sachin-buchhyan/" target="_blank" className="hover:text-ink transition-colors">LinkedIn</a>
            <span>·</span>
            <a href="https://github.com/sachin-kumar2008" target="_blank" className="hover:text-ink transition-colors">GitHub</a>
            <span>·</span>
            <span>Shamli, UP 247776</span>
          </div>
        </section>

        <footer className="pb-10 text-center">
          <p className="font-hand text-muted text-lg">
            made by Sachin, with a lot of coffee ☕
          </p>
        </footer>
      </main>
    </div>
  );
}
