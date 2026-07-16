import React, { useState, useEffect, useRef } from "react";
import {
  Cpu, Wifi, Radio, Zap, Globe, Linkedin, Mail, Phone,
  MapPin, ExternalLink, Award, BookOpen, Briefcase, Code2,
  ChevronDown, Menu, X, Download, Trophy, Star, Send,
  Activity, CircuitBoard, Layers, Shield, Terminal
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─── PCB background SVG ────────────────────────────────────────────────────
function PCBBackground() {
  return (
    <svg
      className="fixed inset-0 w-full h-full opacity-[0.06] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="pcb-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00F5FF" strokeWidth="0.5" />
        </pattern>
        <pattern id="pcb-traces" width="120" height="120" patternUnits="userSpaceOnUse">
          <circle cx="0" cy="0" r="3" fill="none" stroke="#00F5FF" strokeWidth="0.8" />
          <circle cx="120" cy="0" r="3" fill="none" stroke="#00F5FF" strokeWidth="0.8" />
          <circle cx="0" cy="120" r="3" fill="none" stroke="#00F5FF" strokeWidth="0.8" />
          <circle cx="120" cy="120" r="3" fill="none" stroke="#00F5FF" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="3" fill="none" stroke="#22C55E" strokeWidth="0.8" />
          <line x1="0" y1="0" x2="60" y2="0" stroke="#00F5FF" strokeWidth="0.5" />
          <line x1="60" y1="0" x2="60" y2="60" stroke="#00F5FF" strokeWidth="0.5" />
          <line x1="60" y1="60" x2="120" y2="60" stroke="#22C55E" strokeWidth="0.5" />
          <line x1="0" y1="120" x2="0" y2="60" stroke="#0EA5E9" strokeWidth="0.5" />
          <rect x="50" y="50" width="20" height="20" fill="none" stroke="#0EA5E9" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pcb-grid)" />
      <rect width="100%" height="100%" fill="url(#pcb-traces)" />
    </svg>
  );
}

// ─── Animated oscilloscope wave ─────────────────────────────────────────────
function OscilloscopeWave({ color = "#00F5FF", className = "" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={`w-full ${className}`} preserveAspectRatio="none">
      <polyline
        points="0,20 10,20 15,5 20,35 25,20 35,20 40,10 45,30 50,20 60,20 65,8 70,32 75,20 85,20 90,12 95,28 100,20 110,20 115,5 120,35 125,20 135,20 140,10 145,30 150,20 160,20 165,8 170,32 175,20 185,20 190,20 200,20"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 600,
          strokeDashoffset: 600,
          animation: "draw-wave 2s ease forwards infinite",
        }}
      />
      <style>{`
        @keyframes draw-wave {
          0% { stroke-dashoffset: 600; opacity: 0.3; }
          50% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -600; opacity: 0.3; }
        }
      `}</style>
    </svg>
  );
}

// ─── Glowing tag chip ────────────────────────────────────────────────────────
function Tag({ label, color = "cyan" }: { label: string; color?: "cyan" | "green" | "blue" | "orange" }) {
  const colors = {
    cyan: "border-[#00F5FF]/40 text-[#00F5FF] bg-[#00F5FF]/10",
    green: "border-[#22C55E]/40 text-[#22C55E] bg-[#22C55E]/10",
    blue: "border-[#0EA5E9]/40 text-[#0EA5E9] bg-[#0EA5E9]/10",
    orange: "border-[#F97316]/40 text-[#F97316] bg-[#F97316]/10",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border ${colors[color]}`}>
      {label}
    </span>
  );
}

// ─── Section wrapper ─────────────────────────────────────────────────────────
function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative py-20 px-4 md:px-8 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
}

function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-14 text-center">
      <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full border border-[#00F5FF]/30 bg-[#00F5FF]/5">
        <div className="w-1.5 h-1.5 rounded-full bg-[#00F5FF] animate-pulse" />
        <span className="text-[#00F5FF] text-xs font-mono uppercase tracking-widest">{label}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "Space Grotesk" }}>
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-slate-400 text-base max-w-xl mx-auto">{subtitle}</p>}
      <div className="mt-4 flex justify-center">
        <OscilloscopeWave color="#00F5FF" className="h-6 max-w-xs" />
      </div>
    </div>
  );
}

// ─── Glassmorphism card ──────────────────────────────────────────────────────
function GlassCard({ children, className = "", glow = "cyan" }: {
  children: React.ReactNode; className?: string; glow?: "cyan" | "green" | "blue" | "orange";
}) {
  const glows = {
    cyan: "hover:border-[#00F5FF]/50 hover:shadow-[0_0_30px_rgba(0,245,255,0.1)]",
    green: "hover:border-[#22C55E]/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]",
    blue: "hover:border-[#0EA5E9]/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.1)]",
    orange: "hover:border-[#F97316]/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]",
  };
  return (
    <div className={`relative rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 ${glows[glow]} ${className}`}>
      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00F5FF]/30 rounded-tl-xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00F5FF]/30 rounded-br-xl" />
      </div>
      {children}
    </div>
  );
}

// ─── Skill bar ───────────────────────────────────────────────────────────────
function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-300 font-mono">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 8px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
const navLinks = ["Home", "About", "Education", "Skills", "Projects", "Experience", "Achievements", "Patent", "Leadership", "Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    
    const sections = navLinks.map(link => document.getElementById(link.toLowerCase()));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const link = navLinks.find(l => l.toLowerCase() === id);
          if (link) setActive(link);
        }
      });
    }, { threshold: 0.5 });
    
    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const scrollTo = (id: string) => {
    setActive(id);
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#050816]/90 backdrop-blur-md border-b border-[#00F5FF]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded border border-[#00F5FF]/50 flex items-center justify-center bg-[#00F5FF]/10">
            <CircuitBoard size={16} className="text-[#00F5FF]" />
          </div>
          <span className="text-white font-bold font-mono text-sm tracking-wider">ECE.DEV</span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`px-3 py-1.5 text-xs font-mono rounded transition-all duration-200 ${
                active === link
                  ? "text-[#00F5FF] bg-[#00F5FF]/10 border border-[#00F5FF]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-slate-400 hover:text-white">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#050816]/95 backdrop-blur-md border-b border-[#00F5FF]/10 px-4 pb-4">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left px-3 py-2 text-sm font-mono text-slate-400 hover:text-[#00F5FF] transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [typeIdx, setTypeIdx] = useState(0);
  const roles = ["Embedded Systems Developer", "IoT Innovator", "PCB Designer", "Patent Holder"];

  useEffect(() => {
    const t = setInterval(() => setTypeIdx((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/5">
              <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[#22C55E] text-xs font-mono">SYSTEM ONLINE — Available for opportunities</span>
            </div>

            <div>
              <p className="text-slate-400 font-mono text-sm mb-2 tracking-widest">// engineer.init()</p>
              <h1
                className="text-4xl md:text-6xl font-bold text-white leading-tight"
                style={{ fontFamily: "Space Grotesk" }}
              >
                Vishnupriyan <span className="text-[#00F5FF]">V</span>
              </h1>
              <p className="text-lg text-slate-400 mt-1">Electronics & Communication Engineer</p>
            </div>

            <div className="h-10 overflow-hidden">
              <div
                key={typeIdx}
                className="flex items-center gap-2 text-[#00F5FF] font-mono text-lg"
                style={{ animation: "fadeSlideIn 0.4s ease" }}
              >
                <span className="text-[#22C55E]">▶</span>
                {roles[typeIdx]}
                <span className="w-0.5 h-5 bg-[#00F5FF] animate-pulse inline-block" />
              </div>
            </div>

            <p className="text-slate-400 text-base leading-relaxed max-w-lg">
              Passionate ECE undergraduate specializing in embedded systems, IoT solutions, and PCB design.
              Building hardware that bridges the physical and digital world — from microcontrollers to patent-worthy innovations.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="/Vishnupriyan V resume.pdf" download className="group flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00F5FF] text-[#050816] font-semibold text-sm font-mono transition-all hover:shadow-[0_0_25px_rgba(0,245,255,0.4)] hover:scale-105">
                <Download size={15} /> Download CV
              </a>
              <a href="https://leetcode.com/u/Vishnupriyan06/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#00F5FF]/40 text-[#00F5FF] font-mono text-sm hover:bg-[#00F5FF]/10 transition-all">
                <Code2 size={15} /> LeetCode
              </a>
              <a href="https://www.linkedin.com/in/vishnupriyan-v-553b672a2" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0EA5E9]/40 text-[#0EA5E9] font-mono text-sm hover:bg-[#0EA5E9]/10 transition-all">
                <Linkedin size={15} /> LinkedIn
              </a>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#22C55E]/40 text-[#22C55E] font-mono text-sm hover:bg-[#22C55E]/10 transition-all"
              >
                <Mail size={15} /> Contact
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { val: "4+", label: "Projects", color: "#00F5FF" },
                { val: "1", label: "Patent", color: "#22C55E" },
                { val: "2", label: "Internships", color: "#0EA5E9" },
              ].map(({ val, label, color }) => (
                <div key={label} className="text-center p-3 rounded-lg border border-white/10 bg-white/[0.03]">
                  <div className="text-2xl font-bold font-mono" style={{ color }}>{val}</div>
                  <div className="text-xs text-slate-500 font-mono mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — PCB visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Outer ring */}
              <div
                className="absolute inset-0 rounded-full border border-[#00F5FF]/20"
                style={{ animation: "spin 20s linear infinite" }}
              />
              <div
                className="absolute inset-4 rounded-full border border-[#0EA5E9]/15"
                style={{ animation: "spin 15s linear infinite reverse" }}
              />
              <div
                className="absolute inset-8 rounded-full border border-[#22C55E]/10"
                style={{ animation: "spin 10s linear infinite" }}
              />

              {/* Center core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-40 h-40 rounded-2xl bg-gradient-to-br from-[#00F5FF]/10 to-[#0EA5E9]/5 border border-[#00F5FF]/30 flex items-center justify-center shadow-[0_0_60px_rgba(0,245,255,0.15)]">
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    {/* PCB chip lines */}
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="absolute h-px bg-[#00F5FF]/20" style={{ top: `${20 + i * 12}%`, left: "10%", right: "10%" }} />
                    ))}
                  </div>
                  <Cpu size={56} className="text-[#00F5FF] relative z-10" style={{ filter: "drop-shadow(0 0 12px #00F5FF)" }} />
                  <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#00F5FF]/40 rounded" />
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#00F5FF]/40 rounded" />
                  <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-8 w-1 bg-[#00F5FF]/40 rounded" />
                  <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-8 w-1 bg-[#00F5FF]/40 rounded" />
                </div>
              </div>

              {/* Floating nodes */}
              {[
                { icon: Wifi, angle: 0, color: "#00F5FF", label: "IoT" },
                { icon: Radio, angle: 72, color: "#0EA5E9", label: "RF" },
                { icon: Zap, angle: 144, color: "#22C55E", label: "PCB" },
                { icon: Globe, angle: 216, color: "#F97316", label: "Cloud" },
                { icon: Activity, angle: 288, color: "#00F5FF", label: "ADC" },
              ].map(({ icon: Icon, angle, color, label }) => {
                const rad = (angle * Math.PI) / 180;
                const r = 150;
                const x = 50 + (r / 3.84) * Math.cos(rad);
                const y = 50 + (r / 3.84) * Math.sin(rad);
                return (
                  <div
                    key={label}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center border"
                      style={{
                        borderColor: `${color}40`,
                        backgroundColor: `${color}10`,
                        boxShadow: `0 0 15px ${color}33`,
                        animation: `float ${3 + angle / 100}s ease-in-out infinite`,
                      }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <span className="text-[9px] font-mono" style={{ color }}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-slate-500 text-xs font-mono">SCROLL</span>
          <ChevronDown size={16} className="text-[#00F5FF] animate-bounce" />
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading label="01 / PROFILE" title="About Me" subtitle="Hardware engineer by passion, problem solver by nature." />
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Datasheet card */}
        <GlassCard className="p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#00F5FF]/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#00F5FF] tracking-widest mb-1">DATASHEET — STUDENT PROFILE</div>
              <div className="text-white font-bold text-xl" style={{ fontFamily: "Space Grotesk" }}>Vishnupriyan V</div>
            </div>
            <div className="px-2 py-1 rounded border border-[#22C55E]/30 bg-[#22C55E]/10">
              <span className="text-[#22C55E] text-xs font-mono">ACTIVE</span>
            </div>
          </div>

          {[
            { label: "Department", value: "Electronics & Communication Engineering" },
            { label: "Minor Specialization", value: "Internet of Things (IoT)" },
            { label: "DOB", value: "06/03/2006" },
            { label: "Languages", value: "English, Tamil" },
            { label: "Expected Graduation", value: "2027 (Final Year)" },
            { label: "Location", value: "Erode, Tamil Nadu" },
            { label: "Willing to Relocate", value: "Yes" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between text-sm py-1.5 border-b border-white/5">
              <span className="text-slate-500 font-mono">{label}</span>
              <span className="text-slate-200 font-mono text-right max-w-[60%]">{value}</span>
            </div>
          ))}
        </GlassCard>

        {/* Objective + timeline */}
        <div className="space-y-6">
          <GlassCard className="p-6" glow="blue">
            <div className="text-xs font-mono text-[#0EA5E9] tracking-widest mb-3">// career_objective</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Final year student of Electronics & Communication Engineering with practical knowledge of Embedded Systems, IoT and PCB Design through academic and industry projects. Passionate about applying technical skills and analytical thinking to generate innovative and efficient engineering solutions.
            </p>
          </GlassCard>

          <GlassCard className="p-6" glow="blue">
            <div className="text-xs font-mono text-[#0EA5E9] tracking-widest mb-3">// skills_snapshot</div>
            <div className="flex flex-wrap gap-2">
              {["Embedded C", "Arduino", "ESP32", "KiCad", "IoT", "UART", "I2C", "Proteus", "PCB Design", "ThingSpeak", "Java", "SMT"].map((s, i) => (
                <Tag key={s} label={s} color={["cyan", "blue", "green", "orange"][i % 4] as "cyan" | "blue" | "green" | "orange"} />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </Section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────
function EducationSection() {
  const items = [
    {
      year: "2023 – 2027",
      degree: "B.E. Electronics & Communication Engineering",
      minor: "Minor in Internet of Things (IoT)",
      institution: "Nandha Engineering College",
      board: "Anna University",
      badge: "7.83 CGPA",
      color: "#00F5FF",
      icon: "🎓",
    },
    {
      year: "Passed Out 2023",
      degree: "Higher Secondary Certificate (Class XII)",
      minor: "HSC — Science Stream",
      institution: "Nandhi Matriculation Higher Secondary School, Erode",
      board: "State Board",
      badge: "83.16%",
      color: "#22C55E",
      icon: "📚",
    },
  ];

  return (
    <Section id="education">
      <SectionHeading label="02 / EDUCATION" title="Academic Background" subtitle="Foundation built on rigorous engineering fundamentals." />
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F5FF] via-[#22C55E] to-[#0EA5E9]" />
        <div className="space-y-8 pl-16">
          {items.map((item) => (
            <div key={item.year} className="relative">
              <div
                className="absolute -left-[46px] top-6 w-4 h-4 rounded-full border-2 border-[#050816] flex items-center justify-center text-xs"
                style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}` }}
              />
              <GlassCard className="p-6" glow={item.color === "#00F5FF" ? "cyan" : item.color === "#22C55E" ? "green" : "blue"}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="text-xs font-mono mb-1" style={{ color: item.color }}>{item.year}</div>
                    <h3 className="text-white font-bold text-base" style={{ fontFamily: "Space Grotesk" }}>{item.degree}</h3>
                    {item.minor && <p className="text-slate-500 text-xs font-mono mt-0.5">{item.minor}</p>}
                  </div>
                  <span
                    className="px-3 py-1 rounded-lg text-xs font-mono font-bold border"
                    style={{ borderColor: `${item.color}40`, color: item.color, backgroundColor: `${item.color}10` }}
                  >
                    {item.badge}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
                  <span>{item.institution}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-600 inline-block" />
                  <span>{item.board}</span>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
const skillGroups = [
  {
    title: "Programming", icon: Code2, color: "#00F5FF",
    skills: [
      { name: "C", level: 90 },
      { name: "Embedded C", level: 95 },
      { name: "Java (Intermediate)", level: 70 },
    ],
  },
  {
    title: "Embedded & IoT", icon: Wifi, color: "#22C55E",
    skills: [
      { name: "IoT System Development", level: 90 },
      { name: "Serial Comm (UART, I2C)", level: 88 },
      { name: "Sensor Integration", level: 90 },
    ],
  },
  {
    title: "Hardware & Electronics", icon: CircuitBoard, color: "#0EA5E9",
    skills: [
      { name: "PCB Design", level: 85 },
      { name: "Circuit Design & Debugging", level: 88 },
      { name: "Soldering & Prototyping", level: 85 },
    ],
  },
  {
    title: "Tools & Exposure", icon: Layers, color: "#F97316",
    skills: [
      { name: "Arduino IDE & Proteus", level: 90 },
      { name: "KiCad & ThingSpeak", level: 85 },
      { name: "SMT Line Handling", level: 80 },
      { name: "PCB Inspection", level: 82 },
    ],
  },
];

function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading label="03 / SPECIFICATIONS" title="Technical Skills" subtitle="A full-stack hardware engineer's toolkit." />
      <div className="grid md:grid-cols-2 gap-6">
        {skillGroups.map(({ title, icon: Icon, color, skills }) => (
          <GlassCard key={title} className="p-6 space-y-5" glow={color === "#00F5FF" ? "cyan" : color === "#0EA5E9" ? "blue" : color === "#22C55E" ? "green" : "orange"}>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center border"
                style={{ borderColor: `${color}40`, backgroundColor: `${color}15`, boxShadow: `0 0 12px ${color}22` }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <span className="text-white font-semibold text-sm font-mono">{title}</span>
            </div>
            <div className="space-y-4">
              {skills.map(({ name, level }) => (
                <SkillBar key={name} name={name} level={level} color={color} />
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Badge cloud */}
      <div className="mt-10 flex flex-wrap gap-2 justify-center">
        {["Embedded C", "Arduino", "ESP32", "KiCad", "Proteus", "UART", "I2C", "SPI", "IoT", "MQTT", "ThingSpeak", "PCB Design", "SMT", "Hardware Debug", "Java", "Python"].map((s, i) => (
          <Tag key={s} label={s} color={["cyan", "blue", "green", "orange"][i % 4] as "cyan" | "blue" | "green" | "orange"} />
        ))}
      </div>
    </Section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
const projects = [
  {
    id: "P01",
    title: "HillSmart Farming System",
    description: "Developed an IoT-enabled smart farming system using Embedded Systems for automated irrigation and sensor-based environmental monitoring, improving water efficiency and minimizing manual intervention in hilly agricultural regions.",
    tags: ["IoT", "Embedded", "Automation", "Sensors"],
    color: "#22C55E",
    icon: Globe,
    highlights: ["Automated irrigation", "Environmental monitoring", "Improved water efficiency"],
  },
  {
    id: "P02",
    title: "Smart LPG Gas Leakage Detection",
    description: "Designed an Embedded System for LPG gas leakage detection with automatic power isolation, enabling real-time monitoring and enhancing industrial safety through automated hazard prevention. The project resulted in a published patent.",
    tags: ["Embedded", "Safety", "Patent", "KiCad"],
    color: "#F97316",
    icon: Shield,
    highlights: ["Automatic power isolation", "Real-time monitoring", "Published patent"],
  },
  {
    id: "P03",
    title: "Hairpin Bend Signal Automation System",
    description: "Developed an Embedded System for automated vehicle detection and real-time traffic signaling, improving road safety at mountainous hairpin bends during low-visibility conditions.",
    tags: ["Traffic", "Sensors", "Automation", "Embedded"],
    color: "#0EA5E9",
    icon: Activity,
    highlights: ["Automated vehicle detection", "Real-time traffic signaling", "Low-visibility safety"],
  },
  {
    id: "P04",
    title: "Cricket Boundary Rope Displacement Detection System",
    description: "Developed an Embedded System for real-time boundary rope displacement detection using sensor-based monitoring, enabling accurate and reliable boundary decision support in cricket matches.",
    tags: ["Sensors", "Embedded", "Sports Technology"],
    color: "#00F5FF",
    icon: Radio,
    highlights: ["Real-time displacement detection", "Accurate boundary decisions", "Sensor-based monitoring"],
  },
];

function ProjectsSection() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Section id="projects">
      <SectionHeading label="04 / HARDWARE MODULES" title="Projects" subtitle="PCB-edge cards, each a real engineering solution." />
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => {
          const Icon = p.icon;
          const isOpen = active === p.id;
          return (
            <GlassCard
              key={p.id}
              className="p-6 cursor-pointer group"
              glow={p.color === "#22C55E" ? "green" : p.color === "#F97316" ? "orange" : p.color === "#0EA5E9" ? "blue" : "cyan"}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center border"
                    style={{ borderColor: `${p.color}40`, backgroundColor: `${p.color}15`, boxShadow: `0 0 15px ${p.color}22` }}
                  >
                    <Icon size={18} style={{ color: p.color }} />
                  </div>
                  <span className="text-xs font-mono text-slate-500">{p.id}</span>
                </div>
                <button
                  onClick={() => setActive(isOpen ? null : p.id)}
                  className="w-7 h-7 rounded border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/30 transition-all"
                >
                  <span className="text-xs">{isOpen ? "−" : "+"}</span>
                </button>
              </div>

              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "Space Grotesk" }}>{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.description}</p>

              {isOpen && (
                <div className="mb-4 space-y-2 border-t border-white/5 pt-4">
                  {p.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                      {h}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2 py-0.5 rounded border"
                    style={{ borderColor: `${p.color}30`, color: p.color, backgroundColor: `${p.color}08` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
const experiences = [
  {
    role: "SMT Fabrication Intern",
    company: "IIT Madras",
    period: "June 2026",
    location: "Chennai, Tamil Nadu",
    desc: "Hands-on experience in SMT, PCB assembly, soldering, and component inspection. Participated in SMT line operations and quality assurance.",
    tags: ["SMT", "PCB Assembly", "Soldering", "Quality Assurance", "Component Inspection"],
    color: "#00F5FF",
  },
  {
    role: "Embedded Systems Intern",
    company: "SAN TECHNOVATION PVT LTD",
    period: "May 2024 – Jun 2024",
    location: "Tamil Nadu",
    desc: "Hands-on experience in Embedded Systems, microcontroller programming and hardware debugging. Performed embedded system testing and validation.",
    tags: ["Embedded C", "Microcontrollers", "Hardware Debug", "Testing", "Validation"],
    color: "#0EA5E9",
  },
];

function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading label="05 / SIGNAL PATH" title="Experience" subtitle="Real-world engineering internships." />
      <div className="relative max-w-3xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F5FF] via-[#0EA5E9] to-transparent" />
        <div className="space-y-8 pl-16">
          {experiences.map((exp) => (
            <div key={exp.role} className="relative">
              <div
                className="absolute -left-[46px] top-6 w-4 h-4 rounded-full border-2 border-[#050816]"
                style={{ backgroundColor: exp.color, boxShadow: `0 0 12px ${exp.color}` }}
              />
              <GlassCard
                className="p-6"
                glow={exp.color === "#00F5FF" ? "cyan" : "blue"}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="text-white font-bold text-base" style={{ fontFamily: "Space Grotesk" }}>{exp.role}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase size={12} style={{ color: exp.color }} />
                      <span className="text-sm font-mono" style={{ color: exp.color }}>{exp.company}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-slate-400">{exp.period}</div>
                    <div className="flex items-center gap-1 justify-end mt-1">
                      <MapPin size={10} className="text-slate-500" />
                      <span className="text-xs text-slate-500">{exp.location}</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((t) => (
                    <Tag key={t} label={t} color={exp.color === "#00F5FF" ? "cyan" : "blue"} />
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Achievements ─────────────────────────────────────────────────────────────
const achievements = [
  { title: "PALS innoWAH Hackathon Finalist", desc: "Finalist at PALS innoWAH Hackathon, IIT Madras — secured ₹50,000 Idea-to-Impact Funding for the HillSmart Farming System.", icon: Trophy, color: "#F97316" },
  { title: "First Prize — KPR Institute", desc: "First Prize at the Project Expo conducted by KPR Institute of Engineering and Technology.", icon: Award, color: "#22C55E" },
  { title: "First Prize — Sona College", desc: "First Prize at the Project Expo conducted by Sona College of Technology.", icon: Star, color: "#00F5FF" },
  { title: "Winner — Kongu Engineering", desc: "Winner of the Project Presentation conducted by Kongu Engineering College.", icon: BookOpen, color: "#0EA5E9" },
];

function AchievementsSection() {
  return (
    <Section id="achievements">
      <SectionHeading label="06 / SYSTEM LOG" title="Achievements" subtitle="Recognized for hardware innovation and research." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map(({ title, desc, icon: Icon, color }) => (
          <GlassCard
            key={title}
            className="p-6 text-center group"
            glow={color === "#F97316" ? "orange" : color === "#22C55E" ? "green" : color === "#00F5FF" ? "cyan" : "blue"}
          >
            <div
              className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center border"
              style={{
                borderColor: `${color}40`,
                backgroundColor: `${color}12`,
                boxShadow: `0 0 20px ${color}22`,
              }}
            >
              <Icon size={24} style={{ color, filter: `drop-shadow(0 0 6px ${color})` }} />
            </div>
            <h3 className="text-white font-bold text-sm mb-2" style={{ fontFamily: "Space Grotesk" }}>{title}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ─── Patent ────────────────────────────────────────────────────────────────────
function PatentSection() {
  return (
    <Section id="patent">
      <SectionHeading label="07 / PATENT REGISTRY" title="Published Patent" />
      <div className="max-w-2xl mx-auto">
        <GlassCard className="p-8" glow="orange">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-[#F97316]/30 bg-[#F97316]/10 flex-shrink-0">
              <BookOpen size={20} className="text-[#F97316]" style={{ filter: "drop-shadow(0 0 6px #F97316)" }} />
            </div>
            <div>
              <div className="text-xs font-mono text-[#F97316] tracking-widest mb-2">PATENT APPLICATION — PUBLISHED</div>
              <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "Space Grotesk" }}>
                Smart LPG Gas Leakage Detection and Automatic Power Cut-Off System
              </h3>
              <p className="text-slate-400 text-sm mb-3">Vishnupriyan V — Published Patent</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                An Embedded System designed for LPG gas leakage detection with automatic power isolation, enabling
                real-time monitoring and enhancing industrial safety through automated hazard prevention. The project
                resulted in a successfully published patent.
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag label="Published Patent" color="orange" />
                <Tag label="Indian Patent Office" color="orange" />
                <Tag label="Embedded Systems" color="orange" />
              </div>
            </div>
          </div>
          {/* Document notch */}
          <div className="mt-6 pt-4 border-t border-[#F97316]/10 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-500">Status: Published — Under Examination</span>
            <button className="flex items-center gap-1.5 text-xs font-mono text-[#F97316] hover:text-[#F97316]/80 transition-colors">
              <ExternalLink size={11} /> View Patent
            </button>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}

// ─── Leadership ───────────────────────────────────────────────────────────────
const leadershipItems = [
  {
    title: "IEEE & IETE Member",
    org: "Professional Memberships",
    period: "2025 – Present",
    desc: "Active IEEE Student Member (2025–Present) and IETE Student Member (Jul 2025–Jul 2028). Participated in IEEE Hackathons by Sairam Institutions and SRM Institute of Science and Technology. Presented technical papers and projects at intercollegiate symposiums.",
    color: "#0EA5E9",
    icon: "⚡",
  },
  {
    title: "NSS Volunteer",
    org: "National Service Scheme",
    period: "2023 – 2025",
    desc: "Contributed to tree plantation, social welfare, and community service initiatives. Participated in the 7-Day NSS Special Camp (June 2025), supporting rural community development activities.",
    color: "#22C55E",
    icon: "🤝",
  },
  {
    title: "Tree Plantation Club",
    org: "Environmental Initiative",
    period: "2023 – Present",
    desc: "Active member of the Tree Plantation Club. Participated in tree plantation and conservation initiatives, contributing to environmental sustainability. Supported leadership, teamwork and community involvement.",
    color: "#22C55E",
    icon: "🌳",
  },
];

function LeadershipSection() {
  return (
    <Section id="leadership">
      <SectionHeading label="08 / EXTRACURRICULAR" title="Leadership & Activities" subtitle="Beyond the lab — community, service, and professional growth." />
      <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {leadershipItems.map(({ title, org, period, desc, color, icon }) => (
          <GlassCard
            key={title}
            className="p-6 group"
            glow={color === "#22C55E" ? "green" : color === "#0EA5E9" ? "blue" : "cyan"}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 border"
                style={{ borderColor: `${color}30`, backgroundColor: `${color}10`, boxShadow: `0 0 12px ${color}20` }}
              >
                {icon}
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-0.5" style={{ fontFamily: "Space Grotesk" }}>{title}</h3>
                <div className="text-xs font-mono mb-1" style={{ color }}>{org}</div>
                <div className="text-xs font-mono text-slate-500 mb-2">{period}</div>
                <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ─── Contact ───────────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <Section id="contact">
      <SectionHeading label="09 / UPLINK" title="Contact" subtitle="Open a channel — always ready to collaborate." />
      <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Info */}
        <div className="space-y-5">
          <GlassCard className="p-6" glow="cyan">
            <div className="text-xs font-mono text-[#00F5FF] tracking-widest mb-4">// contact_info</div>
            <div className="space-y-4">
              {([
                { icon: Mail, label: "Email", value: "vvishnupriyan2006@gmail.com", color: "#00F5FF", href: "mailto:vvishnupriyan2006@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 93449 76075", color: "#22C55E", href: "tel:+919344976075" },
                { icon: MapPin, label: "Location", value: "Erode, Tamil Nadu", color: "#0EA5E9", href: "" },
                { icon: ExternalLink, label: "LeetCode", value: "leetcode.com/u/Vishnupriyan06", color: "#F97316", href: "https://leetcode.com/u/Vishnupriyan06/" },
                { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/vishnupriyan-v", color: "#0EA5E9", href: "https://www.linkedin.com/in/vishnupriyan-v-553b672a2" },
              ] as { icon: LucideIcon; label: string; value: string; color: string; href: string }[]).map(({ icon: Icon, label, value, color, href }) => {
                const isLink = href.length > 0;
                const Wrapper = isLink ? "a" : "div";
                const wrapperProps = isLink
                  ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" }
                  : {};
                return (
                  <Wrapper key={label} {...wrapperProps} className="flex items-center gap-3 group hover:opacity-80 transition-opacity">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0"
                      style={{ borderColor: `${color}30`, backgroundColor: `${color}10` }}
                    >
                      <Icon size={14} style={{ color }} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">{label}</div>
                      <div className={`text-slate-200 text-sm font-mono ${isLink ? "group-hover:underline" : ""}`}>{value}</div>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Terminal form */}
        <GlassCard className="p-6" glow="green">
          <div className="flex items-center gap-2 mb-6">
            <Terminal size={14} className="text-[#22C55E]" />
            <span className="text-xs font-mono text-[#22C55E] tracking-widest">TRANSMIT MESSAGE</span>
            <div className="flex gap-1 ml-auto">
              {["#F97316", "#22C55E", "#00F5FF"].map((c) => (
                <div key={c} className="w-2 h-2 rounded-full" style={{ backgroundColor: c, opacity: 0.7 }} />
              ))}
            </div>
          </div>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-[#22C55E] flex items-center justify-center">
                <span className="text-[#22C55E] text-2xl">✓</span>
              </div>
              <p className="text-[#22C55E] font-mono text-sm">Message transmitted successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: "name", label: "Name", type: "text", placeholder: "John Doe" },
                { key: "email", label: "Email", type: "email", placeholder: "john@example.com" },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-mono text-slate-500 mb-1.5">{`> ${label}`}</label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-[#00F5FF]/20 rounded-lg px-4 py-2.5 text-sm text-white font-mono placeholder-slate-600 focus:outline-none focus:border-[#00F5FF]/50 focus:shadow-[0_0_12px_rgba(0,245,255,0.1)] transition-all"
                    required
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-1.5">{"> Message"}</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Your message..."
                  className="w-full bg-white/5 border border-[#00F5FF]/20 rounded-lg px-4 py-2.5 text-sm text-white font-mono placeholder-slate-600 focus:outline-none focus:border-[#00F5FF]/50 focus:shadow-[0_0_12px_rgba(0,245,255,0.1)] transition-all resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#22C55E] text-[#050816] font-bold font-mono text-sm hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:scale-[1.02] transition-all"
              >
                <Send size={14} /> TRANSMIT
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </Section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-[#00F5FF]/10 py-8 text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <CircuitBoard size={14} className="text-[#00F5FF]" />
        <span className="text-xs font-mono text-slate-500">Vishnupriyan V — ECE Portfolio v1.0.0</span>
      </div>
      <p className="text-xs font-mono text-slate-600">Built with precision. Powered by passion.</p>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      className="min-h-screen text-foreground relative overflow-x-hidden"
      style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#050816" }}
    >
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-8px); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .floating-node {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      <PCBBackground />

      {/* Radial glow blobs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)" }} />
      <div className="fixed bottom-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(34,197,94,0.03) 0%, transparent 70%)" }} />
      <div className="fixed top-2/3 left-1/3 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(14,165,233,0.04) 0%, transparent 70%)" }} />

      <Navbar />
      <HeroSection />
      <div className="border-t border-[#00F5FF]/5" />
      <AboutSection />
      <div className="border-t border-[#00F5FF]/5" />
      <EducationSection />
      <div className="border-t border-[#00F5FF]/5" />
      <SkillsSection />
      <div className="border-t border-[#00F5FF]/5" />
      <ProjectsSection />
      <div className="border-t border-[#00F5FF]/5" />
      <ExperienceSection />
      <div className="border-t border-[#00F5FF]/5" />
      <AchievementsSection />
      <div className="border-t border-[#00F5FF]/5" />
      <PatentSection />
      <div className="border-t border-[#00F5FF]/5" />
      <LeadershipSection />
      <div className="border-t border-[#00F5FF]/5" />
      <ContactSection />
      <Footer />
    </div>
  );
}
