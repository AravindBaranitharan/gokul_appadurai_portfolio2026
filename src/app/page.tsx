"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import * as THREE from "three";

/* ============================================
   DATA
   ============================================ */

const events = [
  { icon: "fas fa-laptop-code", year: "2024", title: "National Level Hackathon", desc: "Built a working prototype in 24 hours with a team, addressing a real social challenge.", tags: ["Hackathon", "Team Project", "24hrs"] },
  { icon: "fas fa-chalkboard-teacher", year: "2024", title: "AI/ML Technical Workshop", desc: "Intensive hands-on workshop on ML fundamentals, data preprocessing, model training, and deployment.", tags: ["Workshop", "AI/ML", "Hands-on"] },
  { icon: "fas fa-microphone-alt", year: "2024", title: "Technical Paper Presentation", desc: "Presented on Python\u2019s applications in solving social problems, honing communication and technical articulation.", tags: ["Presentation", "Python", "Research"] },
  { icon: "fas fa-trophy", year: "2025", title: "Coding Competition", desc: "Solved algorithmic challenges under time pressure, deepening understanding of data structures and optimization.", tags: ["Competition", "Algorithms"] },
  { icon: "fas fa-robot", year: "2025", title: "Robotics Workshop & Demo", desc: "Built and programmed a working robotic model combining Python with physical components.", tags: ["Robotics", "Hardware", "Python"] },
  { icon: "fas fa-network-wired", year: "2025", title: "Tech Seminar & Networking", desc: "Connected with industry professionals and like-minded developers discussing emerging technologies.", tags: ["Seminar", "Networking"] },
];

const projects = [
  { icon: "fas fa-brain", title: "AI-Powered Sentiment Analyzer", desc: "ML application analyzing text sentiment in real-time to understand public opinion on social issues using NLP.", tech: ["Python", "NLTK", "Scikit-learn", "Flask"], role: "Solo Developer", cat: "ai-ml python", hasDemo: true },
  { icon: "fas fa-tasks", title: "Smart Task Automation Suite", desc: "Python scripts automating repetitive daily tasks \u2014 file organization, email filtering, and data cleanup.", tech: ["Python", "OS Module", "Automation"], role: "Creator & Developer", cat: "python" },
  { icon: "fas fa-eye", title: "Computer Vision Object Detector", desc: "Real-time object detection and classification system using OpenCV and deep learning models via camera feed.", tech: ["Python", "OpenCV", "TensorFlow", "YOLO"], role: "Lead Developer", cat: "ai-ml python" },
  { icon: "fas fa-robot", title: "Robotics Control Interface", desc: "Python-based control interface enabling remote control, sensor reading, and automated movement patterns.", tech: ["Python", "Tkinter", "Arduino", "Serial"], role: "Team Lead", cat: "robotics python" },
  { icon: "fas fa-globe", title: "Social Impact Dashboard", desc: "Web dashboard visualizing social impact data \u2014 tracking community initiatives and outcome metrics.", tech: ["Python", "Django", "Chart.js", "PostgreSQL"], role: "Full Stack Developer", cat: "web python", hasDemo: true },
  { icon: "fas fa-comments", title: "AI Chatbot for Students", desc: "Intelligent chatbot helping students with academic queries, study planning, and resource recommendations using NLP.", tech: ["Python", "Transformers", "FastAPI", "NLP"], role: "Solo Developer", cat: "ai-ml python" },
];

const skillCategories = [
  {
    icon: "fas fa-code", title: "Programming Languages",
    skills: [
      { icon: "fab fa-python", name: "Python", level: 90, primary: true },
      { icon: "fab fa-java", name: "Java", level: 60 },
      { icon: "fab fa-js", name: "JavaScript", level: 55 },
      { icon: "fas fa-database", name: "SQL", level: 65 },
      { icon: "fab fa-html5", name: "HTML/CSS", level: 70 },
    ],
  },
  {
    icon: "fas fa-layer-group", title: "Frameworks & Libraries",
    skills: [
      { icon: "fas fa-fire", name: "TensorFlow", level: 65 },
      { icon: "fas fa-flask", name: "Flask / Django", level: 70 },
      { icon: "fas fa-chart-bar", name: "Pandas / NumPy", level: 75 },
      { icon: "fas fa-eye", name: "OpenCV", level: 60 },
      { icon: "fas fa-cog", name: "Scikit-learn", level: 65 },
    ],
  },
  {
    icon: "fas fa-tools", title: "Tools & Platforms",
    skills: [
      { icon: "fab fa-git-alt", name: "Git / GitHub", level: 75 },
      { icon: "fas fa-terminal", name: "VS Code", level: 85 },
      { icon: "fab fa-linux", name: "Linux / CLI", level: 60 },
      { icon: "fas fa-cloud", name: "Google Colab", level: 70 },
      { icon: "fas fa-microchip", name: "Arduino / IoT", level: 50 },
    ],
  },
];

const marqueeItems = [
  "Python", "TensorFlow", "Flask", "Django", "OpenCV", "Scikit-learn",
  "Pandas", "NumPy", "Arduino", "Git", "Linux", "NLP", "YOLO",
  "FastAPI", "PostgreSQL", "Robotics", "Machine Learning", "Deep Learning",
];

/* ============================================
   HOOKS
   ============================================ */

function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll(".animate-on-scroll");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = Number((e.target as HTMLElement).dataset.delay) || 0;
            setTimeout(() => e.target.classList.add("animated"), delay);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useCountUp(ref: React.RefObject<HTMLSpanElement | null>, target: number) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 1600;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = String(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          obs.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, target]);
}

function useSkillBars() {
  useEffect(() => {
    const bars = document.querySelectorAll<HTMLElement>(".skill-bar-el");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.width = el.dataset.level + "%";
            el.classList.add("skill-bar-animated");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    bars.forEach((b) => obs.observe(b));
    return () => obs.disconnect();
  }, []);
}

function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return pos;
}

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-72px 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sectionIds]);
  return active;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let ticking = false;
    const handler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const total = document.documentElement.scrollHeight - window.innerHeight;
          setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return progress;
}

/* ============================================
   UTILITY COMPONENTS
   ============================================ */

function CursorGlow({ mousePos }: { mousePos: { x: number; y: number } }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
      style={{
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(204,255,0,0.035), transparent 80%)`,
      }}
    />
  );
}

function ScrollProgress({ progress }: { progress: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-[10001] h-[2px] bg-transparent">
      <div
        className="h-full bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.5)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div ref={ref} onMouseMove={handleMouseMove} className={`glow-card relative ${className}`}>
      <div className="glow-card-light" />
      {children}
    </div>
  );
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -6;
    const rotateY = (x - 0.5) * 6;
    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (ref.current) {
      ref.current.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    }
  }, []);

  return (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={`tilt-card ${className}`}>
      {children}
    </div>
  );
}

function MagneticButton({ children, className = "", href, onClick }: { children: React.ReactNode; className?: string; href?: string; onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.03)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (ref.current) {
      ref.current.style.transform = "translate(0,0) scale(1)";
    }
  }, []);

  return (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={`inline-block transition-transform duration-200 ${className}`}>
      {href ? (
        <a href={href}>{children}</a>
      ) : (
        <button onClick={onClick} className="cursor-pointer">{children}</button>
      )}
    </div>
  );
}

function SectionDivider() {
  return <div className="section-divider my-0" />;
}

function SectionLabel({ num, tag }: { num: string; tag: string }) {
  return (
    <div className="flex items-center gap-4 mb-4 animate-on-scroll">
      <span className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center font-[family-name:var(--font-jetbrains-mono)] text-xs text-[rgba(235,235,235,0.6)]">{num}</span>
      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.6)]">{tag}</span>
    </div>
  );
}

/* ============================================
   SECTION COMPONENTS
   ============================================ */

function Preloader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`preloader ${hidden ? "hidden" : ""}`}>
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#ccff00] flex items-center justify-center text-black text-2xl font-bold mx-auto mb-6 animate-[preloader-logo-pulse_1.5s_ease-in-out_infinite]">
          G
        </div>
        <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)] mb-4">
          INITIALIZING SYSTEM
        </div>
        <div className="w-48 h-[2px] bg-[#161616] rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-[#ccff00] to-[#10b981] rounded-full animate-[preloader-fill_1.8s_ease-in-out_forwards]" />
        </div>
      </div>
    </div>
  );
}

const NAV_SECTIONS = ["about", "journey", "achievements", "projects", "skills", "contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(NAV_SECTIONS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const links: [string, string][] = [
    ["#about", "About"],
    ["#journey", "Journey"],
    ["#achievements", "Achievements"],
    ["#projects", "Projects"],
    ["#skills", "Skills"],
    ["#contact", "Contact"],
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0c0c0c]/90 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[60px] sm:h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#ccff00] flex items-center justify-center text-black text-lg font-bold transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] group-hover:scale-110">
            G
          </div>
          <span className="font-medium text-[#ebebeb] hidden sm:block">
            APPAtacker
          </span>
        </a>

        {/* Desktop nav pill */}
        <div className="hidden lg:flex items-center bg-[rgba(255,255,255,0.05)] backdrop-blur-xl rounded-full px-2 py-1.5 border border-[rgba(255,255,255,0.08)]">
          {links.map(([href, label]) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`px-4 py-1.5 text-sm rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#ccff00] text-black font-semibold shadow-[0_0_15px_rgba(204,255,0,0.25)]"
                    : "text-[rgba(235,235,235,0.6)] hover:text-[#ebebeb] hover:bg-[rgba(255,255,255,0.05)]"
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>

        {/* Right */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.6)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] animate-[pulse-lime_2s_infinite]" />
            <span>AVAILABLE</span>
          </div>
          <MagneticButton href="#contact">
            <span className="bg-[#ebebeb] text-black px-5 py-2 rounded-full text-sm font-semibold block">
              Let&apos;s Talk
            </span>
          </MagneticButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-[#ebebeb] rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#ebebeb] rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#ebebeb] rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0c0c0c]/95 backdrop-blur-xl ${
          mobileOpen ? "max-h-[500px] pb-6" : "max-h-0"
        }`}
      >
        <div className="px-6 flex flex-col gap-1">
          {[...links, ["#events", "Events"] as [string, string], ["#resume", "Resume"] as [string, string]].map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 text-[rgba(235,235,235,0.6)] hover:text-[#ccff00] rounded-xl hover:bg-[rgba(255,255,255,0.05)] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function StatNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, target);
  return <span ref={ref} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ccff00] tracking-tight">0</span>;
}

function HeroCode() {
  const [visibleLines, setVisibleLines] = useState(0);

  const codeLines = [
    '<span class="hl-kw">class</span> <span class="hl-cls">APPAtacker</span>:',
    '    <span class="hl-kw">def</span> <span class="hl-fn">__init__</span>(<span class="hl-pr">self</span>):',
    '        <span class="hl-pr">self</span>.name = <span class="hl-str">"Gokulappadurai K"</span>',
    '        <span class="hl-pr">self</span>.passion = [',
    '            <span class="hl-str">"Python"</span>,',
    '            <span class="hl-str">"AI/ML"</span>,',
    '            <span class="hl-str">"Robotics"</span>',
    '        ]',
    '        <span class="hl-pr">self</span>.mindset = <span class="hl-str">"Never give up"</span>',
    '',
    '    <span class="hl-kw">def</span> <span class="hl-fn">build</span>(<span class="hl-pr">self</span>):',
    '        <span class="hl-kw">return</span> <span class="hl-str">"Real-world impact"</span>',
  ];

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= codeLines.length) clearInterval(timer);
    }, 120);
    return () => clearInterval(timer);
  }, [codeLines.length]);

  return (
    <div className="glass rounded-3xl overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.1)]">
        <span className="w-3 h-3 rounded-full bg-[#e17055]" />
        <span className="w-3 h-3 rounded-full bg-[#fdcb6e]" />
        <span className="w-3 h-3 rounded-full bg-[#00b894]" />
        <span className="ml-auto font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[rgba(235,235,235,0.3)]">
          appatacker.py
        </span>
      </div>
      <pre className="p-4 sm:p-5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] sm:text-sm leading-relaxed overflow-x-auto min-h-[240px] sm:min-h-[280px]">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className="transition-all duration-400"
            style={{
              opacity: i < visibleLines ? 1 : 0,
              transform: i < visibleLines ? "translateX(0)" : "translateX(12px)",
              transitionDelay: `${i * 30}ms`,
            }}
          >
            <code dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }} />
          </div>
        ))}
        <span
          className="inline-block w-[2px] h-[1.1em] bg-[#ccff00] align-middle animate-[typing-blink_1s_infinite]"
          style={{ opacity: visibleLines >= codeLines.length ? 1 : 0 }}
        />
      </pre>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-[60px] sm:pt-[72px]">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left col */}
          <div className="lg:col-span-7 animate-on-scroll">
            <div className="flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.6)] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] animate-[pulse-lime_2s_infinite]" />
              AI/ML DEVELOPER PORTFOLIO
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-[7.5rem] font-light leading-[0.95] sm:leading-[0.85] tracking-[-0.04em] sm:tracking-[-0.06em] mb-6 sm:mb-8">
              Building the
              <br />
              <span className="text-shimmer italic font-semibold">
                future
              </span>
              <br />
              with Python &amp; AI
            </h1>
            <p className="text-[rgba(235,235,235,0.6)] text-base lg:text-lg max-w-xl mb-8 leading-relaxed">
              I&apos;m <strong className="text-[#ebebeb]">Gokulappadurai K</strong> — aka{" "}
              <strong className="text-[#ccff00]">APPAtacker.py</strong>. I write code that solves
              real-world problems, experiment with AI/ML, and explore robotics. Driven by
              curiosity, fueled by a never-give-up mindset.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {["Python Developer", "AI/ML Enthusiast", "Robotics Explorer"].map((t, i) => (
                <span
                  key={t}
                  className="px-4 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)] text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[rgba(235,235,235,0.6)] animate-on-scroll"
                  data-delay={200 + i * 100}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href="#projects">
                <span className="btn-neon-hover inline-flex items-center gap-2 bg-[#ccff00] text-black px-7 py-3.5 rounded-full font-bold text-sm shadow-[0_0_30px_rgba(204,255,0,0.3)]">
                  <span>View Projects</span>
                  <i className="fas fa-arrow-right" />
                </span>
              </MagneticButton>
              <MagneticButton href="#contact">
                <span className="glass glass-hover inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-[#ebebeb]">
                  Contact Me
                </span>
              </MagneticButton>
              <MagneticButton href="#resume">
                <span className="glass glass-hover inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-[#ebebeb]">
                  Resume
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Right col — animated code mockup */}
          <div className="lg:col-span-5 animate-on-scroll animate-right relative">
            <TiltCard>
              <HeroCode />
            </TiltCard>

            {/* Floating cards — hidden on very small screens to prevent overflow */}
            <div className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-2.5 hidden sm:flex items-center gap-2 animate-[float_6s_ease-in-out_infinite] shadow-lg">
              <i className="fab fa-python text-[#ccff00] text-lg" />
              <span className="text-xs font-semibold">Python</span>
            </div>
            <div className="absolute top-1/2 -right-4 glass rounded-2xl px-4 py-2.5 hidden sm:flex items-center gap-2 animate-[float_6s_ease-in-out_2s_infinite] shadow-lg">
              <i className="fas fa-brain text-[#10b981] text-lg" />
              <span className="text-xs font-semibold">AI/ML</span>
            </div>
            <div className="absolute -bottom-4 left-8 bg-[#ccff00] text-black rounded-2xl px-4 py-2.5 hidden sm:flex items-center gap-2 animate-[float_6s_ease-in-out_4s_infinite] shadow-lg font-bold">
              <i className="fas fa-robot text-lg" />
              <span className="text-xs">Robotics</span>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <GlowCard className="mt-10 sm:mt-16 glass rounded-2xl sm:rounded-3xl px-4 py-6 sm:px-8 sm:py-8 animate-on-scroll">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { target: 10, suffix: "+", label: "PROJECTS" },
              { target: 5, suffix: "+", label: "EVENTS" },
              { target: 15, suffix: "+", label: "SKILLS" },
              { target: 100, suffix: "", label: "CS BOARD SCORE" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="flex items-baseline justify-center">
                  <StatNumber target={s.target} />
                  {s.suffix && <span className="text-2xl font-bold text-[#ccff00] ml-0.5">{s.suffix}</span>}
                </div>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)] mt-1 block">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>
    </section>
  );
}

function TechMarquee() {
  return (
    <div className="py-8 overflow-hidden border-y border-[rgba(255,255,255,0.05)]">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-3 px-8 shrink-0 text-sm font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[rgba(235,235,235,0.2)] hover:text-[#ccff00] transition-colors duration-300 cursor-default select-none"
          >
            <span className="w-1 h-1 rounded-full bg-[rgba(204,255,0,0.3)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="01" tag="ABOUT ME" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          The person behind <span className="text-[#ccff00]">the code</span>
        </h2>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Image col */}
          <div className="lg:col-span-2 animate-on-scroll">
            <TiltCard>
              <GlowCard className="glass rounded-2xl sm:rounded-[2.5rem] aspect-[4/5] flex items-center justify-center mb-6 overflow-hidden">
                <i className="fas fa-code text-6xl text-[#ccff00] opacity-20" />
              </GlowCard>
            </TiltCard>
            <div className="space-y-3">
              {[
                ["fas fa-map-marker-alt", "Tamil Nadu, India"],
                ["fas fa-graduation-cap", "Computer Science Student"],
                ["fas fa-fish", "Aquarium Enthusiast"],
              ].map(([ic, text], i) => (
                <div key={text} className="glass rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-[rgba(235,235,235,0.6)] animate-on-scroll" data-delay={i * 80}>
                  <i className={`${ic} text-[#ccff00] w-5 text-center`} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Content col */}
          <div className="lg:col-span-3 animate-on-scroll animate-right">
            <p className="text-lg leading-relaxed mb-5">
              I&apos;m <strong>Gokulappadurai K</strong> — in the world of code I go by{" "}
              <strong className="text-[#ccff00]">APPAtacker.py</strong>. I believe technology,
              built with empathy, can change the world one line at a time.
            </p>
            <div className="space-y-4 text-[rgba(235,235,235,0.6)] leading-relaxed mb-8">
              <p>My journey started with deep curiosity — the kind that keeps you debugging at 3 AM not because you have to, but because you <em>need</em> to see it work. I fell in love with turning ideas into reality, solving puzzles that actually matter.</p>
              <p>What excites me is building solutions for real-life and social problems. Whether it&apos;s an AI model, a robotics experiment, or a Python script that automates tedium — I chase impact, not trends.</p>
              <p>Beyond the screen, I find peace watching aquarium fish, believe deeply in manifestation and consistent effort, and carry a never-give-up mindset through failures, self-doubt, and breakthroughs. Growth isn&apos;t linear — it&apos;s messy, uncomfortable, and absolutely worth it.</p>
            </div>

            <GlowCard className="glass rounded-2xl p-5 border-l-2 border-[#ccff00] mb-8 overflow-hidden">
              <div className="flex gap-3">
                <i className="fas fa-quote-left text-[#ccff00] text-sm mt-1" />
                <p className="italic text-[rgba(235,235,235,0.6)] text-sm leading-relaxed">
                  &ldquo;Code is not just logic — it&apos;s a language to express solutions for the problems people face every day.&rdquo;
                </p>
              </div>
            </GlowCard>

            <div className="flex flex-wrap gap-2">
              {[
                ["fas fa-fish", "Aquariums"], ["fas fa-robot", "Robotics"], ["fas fa-brain", "AI/ML"],
                ["fas fa-flask", "Experiments"], ["fas fa-star", "Manifestation"], ["fas fa-puzzle-piece", "Problem Solving"],
              ].map(([ic, label], i) => (
                <span key={label} className="glass glass-hover rounded-full px-4 py-2 text-xs font-medium text-[rgba(235,235,235,0.6)] flex items-center gap-2 cursor-default transition-all duration-300 hover:text-[#ccff00] hover:shadow-[0_0_15px_rgba(204,255,0,0.1)] animate-on-scroll" data-delay={i * 60}>
                  <i className={`${ic} text-[#ccff00] text-[10px]`} />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const timelineItems = [
    { icon: "fas fa-seedling", phase: "THE SPARK", title: "First Lines of Code", desc: "The first time I wrote a program that ran \u2014 that feeling of creating something from nothing \u2014 hooked me forever. Simple experiments quickly became a deep passion." },
    { icon: "fas fa-trophy", phase: "THE TURNING POINT", title: "Centum in Computer Science \u2014 Board Exams", desc: "Scoring a perfect 100 wasn\u2019t just a mark \u2014 it was a message to myself. Dedication to something you love produces excellence. This became the first step on my success path.", milestone: true, badge: "100 / 100", quote: "This wasn\u2019t just an exam score. It was the moment I realized what I was truly capable of." },
    { icon: "fas fa-laptop-code", phase: "DEEP DIVE", title: "Embracing Python & AI/ML", desc: "With newfound confidence, I dove into Python and discovered AI/ML. Every project taught something new. Every failure pushed me deeper." },
    { icon: "fas fa-cogs", phase: "EXPANDING HORIZONS", title: "Robotics & Real-World Projects", desc: "Curiosity led me beyond software into robotics and hardware. Code with real-world mechanics opened entirely new possibilities." },
    { icon: "fas fa-rocket", phase: "PRESENT & BEYOND", title: "Building for Impact", desc: "Every project, skill, and challenge is driven by one goal \u2014 to create meaningful change with technology. The journey is just getting started." },
  ];

  return (
    <section id="journey" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="02" tag="MY JOURNEY" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          Every expert was once <span className="text-[#ccff00]">a beginner</span>
        </h2>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 timeline-line-gradient lg:-translate-x-px" />

          {timelineItems.map((item, i) => (
            <div
              key={i}
              className={`relative pl-16 lg:pl-0 mb-12 last:mb-0 animate-on-scroll ${
                i % 2 === 0 ? "lg:pr-[calc(50%+2rem)] lg:text-right" : "lg:pl-[calc(50%+2rem)]"
              }`}
              data-delay={i * 100}
            >
              <div className={`absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                item.milestone ? "bg-[#ccff00] text-black shadow-[0_0_30px_rgba(204,255,0,0.3)]" : "glass border border-[rgba(255,255,255,0.1)]"
              }`}>
                <i className={`${item.icon} ${item.milestone ? "" : "text-[#ccff00]"}`} />
              </div>

              <GlowCard className={`glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden ${
                item.milestone ? "milestone-glow" : ""
              }`}>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[#ccff00] block mb-2">{item.phase}</span>
                <h3 className="text-lg font-bold mb-2 text-left">{item.title}</h3>
                {item.badge && (
                  <div className="inline-flex items-center gap-2 bg-[#ccff00] text-black px-4 py-1.5 rounded-full text-sm font-bold mb-3">
                    <i className="fas fa-award" /><span>{item.badge}</span>
                  </div>
                )}
                <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed text-left">{item.desc}</p>
                {item.quote && (
                  <div className="mt-4 bg-[rgba(204,255,0,0.15)] rounded-xl px-4 py-3 text-sm italic text-[rgba(235,235,235,0.6)] text-left">
                    &ldquo;{item.quote}&rdquo;
                  </div>
                )}
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="03" tag="ACHIEVEMENTS" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          Stories of effort, growth &amp; <span className="text-[#ccff00]">breakthroughs</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Large 2x2 */}
          <TiltCard className="md:col-span-2 md:row-span-2">
            <GlowCard className="glass glass-hover rounded-2xl sm:rounded-[2.5rem] p-8 flex flex-col h-full animate-on-scroll overflow-hidden">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[#ccff00] mb-4">Academic Excellence</span>
              <div className="text-4xl text-[#ccff00] opacity-30 mb-4"><i className="fas fa-medal" /></div>
              <h3 className="text-xl font-bold mb-3">Perfect Score in Computer Science</h3>
              <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed mb-6 flex-1">Achieving centum in board exams wasn&apos;t luck — it was months of focused preparation, countless practice programs, and a refusal to settle. This became the foundation of everything that followed.</p>
              <div className="flex items-end gap-2 h-24 mb-3">
                {[40, 55, 70, 85, 100].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-lg transition-all duration-500 ${i === 4 ? "bg-[#ccff00]" : "bg-[rgba(255,255,255,0.1)]"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#ccff00] text-center">100/100</span>
              <div className="flex gap-4 mt-4 text-xs text-[rgba(235,235,235,0.3)]">
                <span><i className="fas fa-calendar mr-1 text-[#ccff00]" /> Board Examinations</span>
                <span><i className="fas fa-star mr-1 text-[#ccff00]" /> Centum</span>
              </div>
            </GlowCard>
          </TiltCard>

          {/* Tall 1x2 */}
          <TiltCard className="md:row-span-2">
            <GlowCard className="glass glass-hover rounded-2xl sm:rounded-[2.5rem] p-6 flex flex-col h-full animate-on-scroll overflow-hidden" data-delay="100">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[#ccff00] mb-4">Development</span>
              <div className="text-3xl text-[#ccff00] opacity-30 mb-4"><i className="fas fa-code" /></div>
              <h3 className="text-lg font-bold mb-3">First Real-World Project</h3>
              <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed flex-1">Building a project that solved someone&apos;s problem was a watershed moment — code has value beyond the screen. It saves time, reduces effort, and genuinely helps people.</p>
              <div className="flex gap-3 mt-4 text-xs text-[rgba(235,235,235,0.3)]">
                <span><i className="fas fa-code-branch mr-1 text-[#ccff00]" /> Python</span>
                <span><i className="fas fa-heart mr-1 text-[#ccff00]" /> Impact</span>
              </div>
            </GlowCard>
          </TiltCard>

          {/* Accent */}
          <TiltCard>
            <div className="bg-[#ccff00] text-black rounded-2xl sm:rounded-[2.5rem] p-6 relative overflow-hidden animate-on-scroll h-full" data-delay="200">
              <div className="noise-overlay !opacity-[0.08]" />
              <div className="relative z-10">
                <div className="text-3xl opacity-40 mb-3"><i className="fas fa-users" /></div>
                <h3 className="text-lg font-bold mb-2">Hackathon &amp; Events</h3>
                <p className="text-sm opacity-80">Collaboration, time management, and creative pressure — each event was a masterclass.</p>
              </div>
            </div>
          </TiltCard>

          {/* Normal */}
          <TiltCard>
            <GlowCard className="glass glass-hover rounded-2xl sm:rounded-[2.5rem] p-6 animate-on-scroll h-full overflow-hidden" data-delay="300">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[#ccff00] mb-3 block">AI/ML</span>
              <div className="text-3xl text-[#ccff00] opacity-30 mb-3"><i className="fas fa-brain" /></div>
              <h3 className="text-lg font-bold mb-2">AI/ML Milestones</h3>
              <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed">From basic neural networks to real predictions — every model trained brought me closer to understanding intelligent systems.</p>
            </GlowCard>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="04" tag="EVENTS & ACTIVITIES" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          Where learning meets <span className="text-[#ccff00]">experience</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((ev, i) => (
            <TiltCard key={i}>
              <GlowCard className="glass glass-hover rounded-2xl sm:rounded-[2.5rem] p-6 transition-all duration-300 animate-on-scroll h-full overflow-hidden" data-delay={i * 80}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[rgba(204,255,0,0.15)] flex items-center justify-center">
                    <i className={`${ev.icon} text-[#ccff00]`} />
                  </div>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)]">{ev.year}</span>
                </div>
                <h3 className="text-base font-bold mb-2">{ev.title}</h3>
                <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed mb-4">{ev.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ev.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full border border-[rgba(255,255,255,0.1)] text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[rgba(235,235,235,0.3)]">{t}</span>
                  ))}
                </div>
              </GlowCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "python", "ai-ml", "robotics", "web"];
  const filtered = filter === "all" ? projects : projects.filter((p) => p.cat.includes(filter));

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="05" tag="PROJECTS" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 animate-on-scroll">
          Ideas turned into <span className="text-[#ccff00]">reality</span>
        </h2>

        <div className="flex flex-wrap gap-2 mb-12 animate-on-scroll">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              filter === f ? "bg-[#ccff00] text-black font-bold shadow-[0_0_20px_rgba(204,255,0,0.3)]" : "glass text-[rgba(235,235,235,0.6)] hover:text-[#ebebeb]"
            }`}>
              {f === "ai-ml" ? "AI/ML" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <TiltCard key={p.title}>
              <GlowCard className="glass rounded-2xl sm:rounded-[2.5rem] p-6 flex flex-col transition-all duration-300 hover:border-[rgba(204,255,0,0.4)] animate-on-scroll h-full overflow-hidden" data-delay={i * 80}>
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[rgba(204,255,0,0.15)] flex items-center justify-center">
                    <i className={`${p.icon} text-[#ccff00]`} />
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="w-8 h-8 rounded-lg border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[rgba(235,235,235,0.3)] hover:text-[#ccff00] hover:border-[rgba(204,255,0,0.4)] transition-colors text-sm"><i className="fab fa-github" /></a>
                    {p.hasDemo && <a href="#" className="w-8 h-8 rounded-lg border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[rgba(235,235,235,0.3)] hover:text-[#ccff00] hover:border-[rgba(204,255,0,0.4)] transition-colors text-sm"><i className="fas fa-external-link-alt" /></a>}
                  </div>
                </div>
                <h3 className="text-base font-bold mb-2">{p.title}</h3>
                <p className="text-[rgba(235,235,235,0.6)] text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#10b981]">{t}</span>
                  ))}
                </div>
                <div className="text-xs text-[rgba(235,235,235,0.3)] flex items-center gap-1.5">
                  <i className="fas fa-user text-[#ccff00] text-[10px]" />{p.role}
                </div>
              </GlowCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="06" tag="SKILLS & TECHNOLOGIES" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          Tools I use to build <span className="text-[#ccff00]">the future</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => (
            <TiltCard key={cat.title}>
              <GlowCard className="glass glass-hover rounded-2xl sm:rounded-[2.5rem] p-6 animate-on-scroll h-full overflow-hidden" data-delay={ci * 100}>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(255,255,255,0.1)]">
                  <i className={`${cat.icon} text-[#ccff00]`} />
                  <h3 className="text-sm font-bold">{cat.title}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((sk) => (
                    <div key={sk.name} className="flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-lg bg-[rgba(204,255,0,0.15)] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[rgba(204,255,0,0.25)] group-hover:shadow-[0_0_12px_rgba(204,255,0,0.15)]">
                        <i className={`${sk.icon} text-[#ccff00] text-sm`} />
                      </div>
                      <span className="text-sm w-24 shrink-0 transition-colors duration-300 group-hover:text-[#ccff00]">{sk.name}</span>
                      <div className="flex-1 h-1.5 bg-black/50 rounded-full overflow-hidden">
                        <div className="skill-bar-el h-full bg-gradient-to-r from-[#ccff00] to-[#10b981] rounded-full" data-level={sk.level} style={{ width: 0 }} />
                      </div>
                      {sk.primary && (
                        <span className="px-2 py-0.5 bg-[#ccff00] text-black rounded-full text-[9px] font-bold uppercase tracking-wider shrink-0">Primary</span>
                      )}
                    </div>
                  ))}
                </div>
              </GlowCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  const education = [
    { title: "Bachelor of Technology / Engineering", inst: "Computer Science & Engineering", period: "Currently Pursuing", desc: "Core CS, AI/ML, software development. Active in technical clubs, events, and projects." },
    { title: "Higher Secondary Education", inst: "Computer Science Stream", period: "Completed", desc: "Scored centum in CS. Built a strong foundation in programming and problem-solving." },
  ];
  const focus = [
    { title: "Python Development", inst: "Core Expertise", desc: "Applications, automation, web backends, data tools. Python is the primary weapon." },
    { title: "AI & Machine Learning", inst: "Active Exploration", desc: "ML models, NLP, computer vision, data science \u2014 intelligent systems for real problems." },
    { title: "Robotics & IoT", inst: "Experimental Interest", desc: "Software + hardware convergence \u2014 Arduino, sensors, Python control systems." },
  ];

  return (
    <section id="resume" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="07" tag="RESUME & EXPERIENCE" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          A snapshot of my <span className="text-[#ccff00]">professional path</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="animate-on-scroll">
            <h3 className="flex items-center gap-2 text-[#ccff00] font-bold text-lg mb-6"><i className="fas fa-graduation-cap" /> Education</h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <GlowCard key={i} className="glass glass-hover rounded-2xl p-5 transition-all hover:translate-x-1 overflow-hidden">
                  <h4 className="font-bold mb-1">{e.title}</h4>
                  <span className="text-sm text-[#ccff00] block mb-1">{e.inst}</span>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-wider uppercase text-[rgba(235,235,235,0.3)] block mb-2">{e.period}</span>
                  <p className="text-sm text-[rgba(235,235,235,0.6)] leading-relaxed">{e.desc}</p>
                </GlowCard>
              ))}
            </div>
          </div>
          <div className="animate-on-scroll animate-right">
            <h3 className="flex items-center gap-2 text-[#ccff00] font-bold text-lg mb-6"><i className="fas fa-briefcase" /> Focus &amp; Direction</h3>
            <div className="space-y-4">
              {focus.map((f, i) => (
                <GlowCard key={i} className="glass glass-hover rounded-2xl p-5 transition-all hover:translate-x-1 overflow-hidden">
                  <h4 className="font-bold mb-1">{f.title}</h4>
                  <span className="text-sm text-[#ccff00] block mb-2">{f.inst}</span>
                  <p className="text-sm text-[rgba(235,235,235,0.6)] leading-relaxed">{f.desc}</p>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12 animate-on-scroll">
          <MagneticButton href="#">
            <span className="btn-neon-hover inline-flex items-center gap-2 bg-[#ccff00] text-black px-8 py-4 rounded-full font-bold shadow-[0_0_30px_rgba(204,255,0,0.3)]">
              <i className="fas fa-download" /><span>Download Full Resume</span>
            </span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  const steps = [
    { num: "01", title: "Research & Understand", desc: "Every project starts with deep research. I study the problem, understand user pain points, and identify what truly needs solving before writing a single line of code." },
    { num: "02", title: "Experiment & Build", desc: "With clarity on the problem, I prototype rapidly — testing ideas, breaking things, and iterating until the solution feels right. Python and AI/ML are my tools of choice." },
    { num: "03", title: "Refine & Deploy", desc: "A working prototype becomes a polished product through rigorous testing, code optimization, and user-focused refinements. The goal is always real-world impact." },
  ];

  return (
    <section className="relative">
      <div className="bg-[#e5e5e5] text-black rounded-t-[2rem] sm:rounded-t-[4rem] relative z-10 py-16 sm:py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Steps */}
            <div className="animate-on-scroll">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-black/50 block mb-4">
                MY METHODOLOGY
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-8 sm:mb-12 text-black">
                How I approach <span className="italic font-light">every project</span>
              </h2>

              <div className="space-y-8">
                {steps.map((s, i) => (
                  <div key={s.num} className="flex gap-6 items-start group animate-on-scroll" data-delay={i * 120}>
                    <div className="w-14 h-14 rounded-full border-2 border-black/20 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:border-[#ccff00] group-hover:bg-[#ccff00] group-hover:shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold transition-colors duration-300 group-hover:text-black">{s.num}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1">{s.title}</h3>
                      <p className="text-black/60 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Portrait + testimonial */}
            <div className="animate-on-scroll animate-right relative flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-black/10 flex items-center justify-center">
                  <i className="fas fa-user text-6xl text-black/20" />
                </div>
                <div className="absolute -bottom-6 -left-2 right-2 sm:-left-6 sm:right-6 bg-white/80 backdrop-blur-2xl border border-black/10 rounded-xl sm:rounded-[1.5rem] p-4 sm:p-5 shadow-xl">
                  <div className="flex gap-3 items-start">
                    <i className="fas fa-quote-left text-[#ccff00] text-lg mt-0.5" />
                    <div>
                      <p className="text-sm text-black/70 leading-relaxed italic">
                        &ldquo;Discipline paired with passion creates extraordinary results. I believe in building technology that truly matters.&rdquo;
                      </p>
                      <p className="text-xs font-bold mt-2 text-black">— Gokulappadurai K</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 3000); };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <SectionLabel num="08" tag="GET IN TOUCH" />
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.04em] mb-10 sm:mb-16 animate-on-scroll">
          Let&apos;s build something <span className="text-[#ccff00]">meaningful</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="animate-on-scroll">
            <h3 className="text-2xl font-bold mb-4">Let&apos;s Connect</h3>
            <p className="text-[rgba(235,235,235,0.6)] leading-relaxed mb-8">Whether you have a project idea, a collaboration proposal, or just want to say hello — I&apos;m always open to new opportunities.</p>

            <div className="space-y-3 mb-8">
              {[
                { href: "tel:+919025421765", icon: "fas fa-phone", label: "PHONE", value: "+91 9025421765" },
                { href: "https://www.linkedin.com/in/k-gokulappadurai", icon: "fab fa-linkedin-in", label: "LINKEDIN", value: "k-gokulappadurai", ext: true },
                { href: "https://github.com/K-GOKULAPPADURAI", icon: "fab fa-github", label: "GITHUB", value: "K-GOKULAPPADURAI", ext: true },
                { href: "#", icon: "fas fa-map-marker-alt", label: "LOCATION", value: "Tamil Nadu, India" },
              ].map((c) => (
                <GlowCard key={c.label} className="glass glass-hover rounded-2xl p-4 transition-all hover:translate-x-1 overflow-hidden">
                  <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[rgba(204,255,0,0.15)] flex items-center justify-center shrink-0">
                      <i className={`${c.icon} text-[#ccff00]`} />
                    </div>
                    <div>
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)] block">{c.label}</span>
                      <span className="text-sm font-medium">{c.value}</span>
                    </div>
                  </a>
                </GlowCard>
              ))}
            </div>

            <div className="flex gap-3">
              {[
                { href: "https://github.com/K-GOKULAPPADURAI", icon: "fab fa-github", ext: true },
                { href: "https://www.linkedin.com/in/k-gokulappadurai", icon: "fab fa-linkedin-in", ext: true },
                { href: "#", icon: "fab fa-instagram" },
                { href: "#", icon: "fab fa-x-twitter" },
                { href: "tel:+919025421765", icon: "fas fa-phone" },
              ].map((s, i) => (
                <a key={i} href={s.href} {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="w-11 h-11 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[rgba(235,235,235,0.6)] hover:text-black hover:bg-[#ccff00] hover:border-[#ccff00] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(204,255,0,0.3)]" aria-label="social">
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="animate-on-scroll animate-right">
            <GlowCard className="glass rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-8 overflow-hidden">
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: "name", label: "Name", type: "text", ph: "Your name" },
                  { id: "email", label: "Email", type: "email", ph: "Your email" },
                  { id: "subject", label: "Subject", type: "text", ph: "What\u2019s this about?" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="text-sm text-[rgba(235,235,235,0.6)] mb-1.5 block">{f.label}</label>
                    <input type={f.type} id={f.id} name={f.id} placeholder={f.ph} required={f.id !== "subject"} className="w-full px-4 py-3 bg-black border border-[rgba(255,255,255,0.1)] rounded-xl text-[#ebebeb] text-sm placeholder:text-[rgba(235,235,235,0.3)] transition-all" />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="text-sm text-[rgba(235,235,235,0.6)] mb-1.5 block">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Tell me about your idea..." required className="w-full px-4 py-3 bg-black border border-[rgba(255,255,255,0.1)] rounded-xl text-[#ebebeb] text-sm placeholder:text-[rgba(235,235,235,0.3)] transition-all resize-y" style={{ minHeight: 120 }} />
                </div>
                <button type="submit" className={`btn-neon-hover w-full flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all cursor-pointer ${
                  submitted ? "bg-[#10b981] text-black" : "bg-[#ccff00] text-black shadow-[0_0_30px_rgba(204,255,0,0.3)] hover:scale-[1.02]"
                }`}>
                  <i className={submitted ? "fas fa-check" : "fas fa-paper-plane"} />
                  <span>{submitted ? "Message Sent!" : "Send Message"}</span>
                </button>
              </form>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden py-12 sm:py-24">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[4rem] sm:text-[7rem] lg:text-[10rem] font-bold text-white opacity-[0.05] tracking-tighter leading-none">
          SUPER
        </span>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-12 sm:mb-20 animate-on-scroll">
          <p className="text-[rgba(235,235,235,0.6)] text-lg mb-8">Ready to collaborate?</p>
          <MagneticButton href="#contact">
            <span className="btn-neon-hover inline-flex items-center gap-2 sm:gap-3 bg-[#ccff00] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-full text-base sm:text-xl font-bold shadow-[0_0_40px_rgba(204,255,0,0.3)]">
              <span>Let&apos;s Work Together</span>
              <i className="fas fa-arrow-right" />
            </span>
          </MagneticButton>
        </div>

        <div className="h-px bg-[rgba(255,255,255,0.1)] mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#ccff00] flex items-center justify-center text-black text-sm font-bold">
                G
              </div>
              <span className="font-medium">APPAtacker.py</span>
            </div>
            <div className="space-y-2">
              {["Privacy Policy", "Terms of Use", "Disclaimer"].map((l) => (
                <a key={l} href="#" className="block text-sm text-[rgba(235,235,235,0.3)] hover:text-[rgba(235,235,235,0.6)] transition-colors">{l}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)] mb-4">
              NAVIGATION
            </h4>
            <div className="space-y-2">
              {["About", "Journey", "Projects", "Skills", "Resume", "Contact"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="block text-sm text-[rgba(235,235,235,0.6)] hover:text-[#ccff00] transition-colors">{l}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase text-[rgba(235,235,235,0.3)] mb-4">
              CONNECT
            </h4>
            <div className="flex gap-3 flex-wrap">
              {[
                { href: "https://github.com/K-GOKULAPPADURAI", icon: "fab fa-github" },
                { href: "https://www.linkedin.com/in/k-gokulappadurai", icon: "fab fa-linkedin-in" },
                { href: "#", icon: "fab fa-instagram" },
                { href: "#", icon: "fab fa-x-twitter" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[rgba(235,235,235,0.3)] hover:text-[#ccff00] hover:border-[rgba(204,255,0,0.4)] hover:shadow-[0_0_15px_rgba(204,255,0,0.15)] transition-all duration-300"
                  aria-label="social"
                >
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.15em] uppercase text-[rgba(235,235,235,0.3)]">
          &copy; 2026 GOKULAPPADURAI K. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl bg-[#ccff00] text-black flex items-center justify-center shadow-[0_0_30px_rgba(204,255,0,0.3)] hover:scale-110 hover:shadow-[0_0_40px_rgba(204,255,0,0.5)] transition-all duration-300 cursor-pointer ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`} aria-label="Back to top">
      <i className="fas fa-chevron-up" />
    </button>
  );
}

function ThreeAmbientLayer() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();

    const sizes = {
      width: mountEl.clientWidth,
      height: mountEl.clientHeight,
    };

    const camera = new THREE.PerspectiveCamera(60, sizes.width / sizes.height, 0.1, 70);
    camera.position.z = 9.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(sizes.width, sizes.height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountEl.appendChild(renderer.domElement);

    const particleCount = reducedMotion ? 180 : 420;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 5 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 4.4;

      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xccff00,
      size: reducedMotion ? 0.032 : 0.042,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!mountRef.current) return;
      sizes.width = mountRef.current.clientWidth;
      sizes.height = mountRef.current.clientHeight;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
    };

    window.addEventListener("resize", onResize);
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.04;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.04;

      points.rotation.y = elapsed * 0.015;
      points.rotation.x = Math.sin(elapsed * 0.12) * 0.04;
      points.position.x = pointerCurrent.x * 0.25;
      points.position.y = -pointerCurrent.y * 0.18;

      material.opacity = reducedMotion ? 0.12 : 0.12 + Math.sin(elapsed * 0.7) * 0.04;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (mountEl.contains(renderer.domElement)) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-ambient-layer" ref={mountRef} aria-hidden="true" />;
}

/* ============================================
   PARALLAX GLOW SPHERES
   ============================================ */

function ParallaxSpheres({ mousePos }: { mousePos: { x: number; y: number } }) {
  const offsetX = ((mousePos.x / (typeof window !== "undefined" ? window.innerWidth : 1)) - 0.5) * 2;
  const offsetY = ((mousePos.y / (typeof window !== "undefined" ? window.innerHeight : 1)) - 0.5) * 2;

  return (
    <>
      <div className="glow-sphere glow-sphere-1" style={{ transform: `translate(${offsetX * 30}px, ${offsetY * 20}px)` }} />
      <div className="glow-sphere glow-sphere-2" style={{ transform: `translate(${offsetX * -20}px, ${offsetY * -15}px)` }} />
      <div className="glow-sphere glow-sphere-3" style={{ transform: `translate(${offsetX * 15}px, ${offsetY * -25}px)` }} />
    </>
  );
}

/* ============================================
   MAIN PAGE
   ============================================ */

export default function Home() {
  useScrollAnimation();
  useSkillBars();
  const mousePos = useMousePosition();
  const scrollProgress = useScrollProgress();

  return (
    <>
      <ScrollProgress progress={scrollProgress} />
      <CursorGlow mousePos={mousePos} />
      <ThreeAmbientLayer />
      <div className="noise-overlay" />
      <ParallaxSpheres mousePos={mousePos} />

      <Preloader />

      <div className="floating-shell">
        <Navbar />
        <Hero />
        <TechMarquee />
        <About />
        <SectionDivider />
        <Journey />
        <SectionDivider />
        <Achievements />
        <SectionDivider />
        <Events />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Resume />
        <Methodology />
        <Contact />
        <Footer />
      </div>

      <BackToTop />
    </>
  );
}
