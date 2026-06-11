"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Bot,
  Camera,
  ChevronRight,
  Gem,
  Maximize2,
  Mic,
  Moon,
  Move3D,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Sun,
  Upload,
  Wand2,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import Image from "next/image";
import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";

const heroImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90";
const roomImages = [
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
];

const premiumEase = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 42 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: premiumEase } },
};

function LuxuryObject() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ mouse, clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = clock.elapsedTime * 0.18 + mouse.y * 0.22;
    mesh.current.rotation.y = clock.elapsedTime * 0.28 + mouse.x * 0.35;
    mesh.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.12;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.45, 2]} />
      <meshPhysicalMaterial
        color="#c8a45d"
        metalness={0.92}
        roughness={0.18}
        transmission={0.18}
        thickness={0.7}
        clearcoat={1}
      />
    </mesh>
  );
}

function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 24 });
  const ringY = useSpring(y, { stiffness: 220, damping: 24 });
  const auraX = useSpring(x, { stiffness: 90, damping: 30 });
  const auraY = useSpring(y, { stiffness: 90, damping: 30 });
  const scale = useSpring(hovering ? 1.85 : 1, { stiffness: 240, damping: 18 });

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      if (Math.random() > 0.72) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.left = `${event.clientX}px`;
        particle.style.top = `${event.clientY}px`;
        document.body.appendChild(particle);
        gsap.to(particle, {
          x: (Math.random() - 0.5) * 44,
          y: (Math.random() - 0.5) * 44,
          scale: 0,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => particle.remove(),
        });
      }
    };
    const down = (event: MouseEvent) => {
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      gsap.to(ripple, {
        scale: 5,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        onComplete: () => ripple.remove(),
      });
    };
    const over = (event: MouseEvent) => {
      setHovering(Boolean((event.target as HTMLElement).closest("button,a,[data-cursor='magnetic']")));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div className="cursor-aura" style={{ x: auraX, y: auraY }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, scale }} />
      <motion.svg className="cursor-star" viewBox="0 0 24 24" style={{ x, y }}>
        <path fill="#f6e4bd" d="m12 1.8 2.7 7 7.5 3.2-7.5 3.1-2.7 7.1-2.7-7.1L1.8 12l7.5-3.2L12 1.8Z" />
      </motion.svg>
    </>
  );
}

function useLuxuryRuntime() {
  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    root.classList.toggle("dark", stored !== "light");
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 42, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%" },
        },
      );
    });

    const magnetic = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor='magnetic']");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(target, { x: x * 0.18, y: y * 0.18, duration: 0.35, ease: "power3.out" });
    };
    const clearMagnetic = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor='magnetic']");
      if (target) gsap.to(target, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.35)" });
    };
    window.addEventListener("mousemove", magnetic);
    window.addEventListener("mouseout", clearMagnetic);
    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      window.removeEventListener("mousemove", magnetic);
      window.removeEventListener("mouseout", clearMagnetic);
    };
  }, []);
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  return (
    <Button
      size="icon"
      variant="glass"
      aria-label="Toggle theme"
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
      }}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}

function Navbar() {
  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed left-1/2 top-5 z-50 w-[min(1120px,calc(100%-2rem))] -translate-x-1/2"
    >
      <nav className="glass flex items-center justify-between rounded-full px-4 py-3 text-ivory">
        <a href="#" className="flex items-center gap-3" data-cursor="magnetic">
          <span className="grid size-10 place-items-center rounded-full bg-aureate text-obsidian shadow-gold-glow">
            <Gem size={18} />
          </span>
          <span className="font-display text-xl font-semibold">ecolive interiors</span>
        </a>
        <div className="hidden items-center gap-7 text-xs uppercase tracking-[0.24em] text-ivory/70 md:flex">
          {["Studio", "AI", "Portfolio", "Tour", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-champagne">
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="gold" className="hidden sm:inline-flex" data-cursor="magnetic">
            Book Private Viewing
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}

function Hero() {
  const headline = "Interiors sculpted like private works of art";
  return (
    <section className="relative min-h-screen overflow-hidden bg-obsidian text-ivory">
      <motion.div
        aria-hidden
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 9, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image src={heroImage} alt="Cinematic luxury living room" fill priority className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-obsidian" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,rgba(0,0,0,0.72))]" />
      </motion.div>
      <div className="absolute right-0 top-24 h-[52vh] w-[44vw] opacity-70">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.9} />
          <pointLight position={[2, 3, 2]} intensity={5} color="#f6e4bd" />
          <Suspense fallback={null}>
            <LuxuryObject />
          </Suspense>
        </Canvas>
      </div>
      <div className="absolute inset-0 bg-gold-radial opacity-60" />
      <div className="relative z-10 flex min-h-screen items-end px-5 pb-20 pt-36 sm:px-10 lg:px-16">
        <div className="max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-7 text-xs uppercase tracking-[0.42em] text-champagne/80"
          >
            Bespoke residences, AI visualization, immersive previews
          </motion.p>
          <h1 className="max-w-5xl font-display text-[clamp(4.1rem,10vw,10.5rem)] font-medium leading-[0.84] tracking-normal">
            {headline.split(" ").map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className="mr-[0.16em] inline-block luxury-text"
                initial={{ opacity: 0, y: 60, rotateX: -55 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.82, ease: premiumEase }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_auto]"
          >
            <p className="max-w-2xl text-lg leading-8 text-ivory/72">
              A private interior design atelier for homes that need restraint, intelligence, and theatrical presence.
              Explore AI concepts, AR furniture previews, 360 degree tours, and exacting material direction.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" data-cursor="magnetic">
                Design Consultation <ArrowRight size={18} />
              </Button>
              <Button size="lg" variant="glass" data-cursor="magnetic">
                <Play size={18} /> View Portfolio
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-14 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4"
          >
            {["500+ Projects", "150+ Families", "98% Satisfaction", "10+ Years"].map((stat) => (
              <div key={stat} className="glass rounded-lg px-5 py-4">
                <span className="block font-display text-3xl text-champagne">{stat.split(" ")[0]}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ivory/58">{stat.replace(stat.split(" ")[0], "")}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LiquidStat({ value, suffix, label, circular = false }: { value: number; suffix: string; label: string; circular?: boolean }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(true), { threshold: 0.45 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <GlassCard ref={ref} className="group relative overflow-hidden p-6">
      <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100 bg-gold-radial" />
      <div className="relative z-10">
        {circular ? (
          <div className="relative mx-auto mb-6 grid size-44 place-items-center overflow-hidden rounded-full border border-aureate/35 bg-black/20 shadow-gold-glow">
            <motion.div
              className="water-fill absolute bottom-0 h-full w-[120%] bg-gradient-to-t from-aureate via-champagne to-white/60"
              initial={{ y: "100%" }}
              animate={active ? { y: `${100 - value}%` } : { y: "100%" }}
              transition={{ duration: 2.1, ease: "easeOut" }}
            />
            <span className="relative font-display text-5xl text-ivory mix-blend-difference">{active ? value : 0}{suffix}</span>
          </div>
        ) : (
          <div className="relative mb-6 h-56 overflow-hidden rounded-lg border border-white/15 bg-white/5">
            <motion.div
              className="water-fill absolute bottom-0 left-[-8%] h-full w-[116%] bg-gradient-to-t from-aureate via-champagne to-white/70"
              initial={{ y: "100%" }}
              animate={active ? { y: value > 100 ? "8%" : `${100 - value}%` } : { y: "100%" }}
              transition={{ duration: 2.2, ease: "easeOut" }}
            >
              <svg className="absolute -top-9 left-0 h-14 w-full" viewBox="0 0 500 64" preserveAspectRatio="none">
                <path d="M0 35 C80 5 130 60 220 32 C310 4 385 55 500 28 L500 64 L0 64 Z" fill="#f6e4bd" opacity=".86" />
              </svg>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-black/30" />
            <div className="absolute inset-x-6 top-6 h-px bg-white/40" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-6xl text-ivory mix-blend-difference">
                {active ? value : 0}
                {suffix}
              </span>
            </div>
          </div>
        )}
        <p className="text-center text-xs uppercase tracking-[0.25em] text-current/62">{label}</p>
      </div>
    </GlassCard>
  );
}

function Stats() {
  return (
    <section className="section-pad bg-ivory text-obsidian dark:bg-obsidian dark:text-ivory">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Liquid proof" title="Trust, poured in gold." text="Counters are too ordinary for a studio built on precision. Our milestones rise like champagne through hand-cut glass." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <LiquidStat value={92} suffix="%" label="500+ projects completed" />
          <LiquidStat value={84} suffix="%" label="150+ happy families" />
          <LiquidStat value={98} suffix="%" label="98% satisfaction rate" circular />
          <LiquidStat value={76} suffix="%" label="10+ years experience" />
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-14 max-w-3xl"
    >
      <p className="mb-4 text-xs uppercase tracking-[0.38em] text-aureate">{eyebrow}</p>
      <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.9]">{title}</h2>
      <p className="mt-6 max-w-2xl text-base leading-8 text-current/64">{text}</p>
    </motion.div>
  );
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        ry.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
        rx.set(-((event.clientY - rect.top) / rect.height - 0.5) * 10);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={className}
      data-cursor="magnetic"
    >
      {children}
    </motion.div>
  );
}

function About() {
  return (
    <section id="studio" className="section-pad bg-obsidian text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[620px]" data-reveal>
          <Image src={roomImages[1]} alt="Luxury interior lounge" fill className="rounded-lg object-cover" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/60 to-transparent" />
          <GlassCard className="absolute bottom-6 left-6 right-6 p-6">
            <p className="font-display text-3xl">Material libraries, private craftsmen, and quietly obsessive execution.</p>
          </GlassCard>
        </div>
        <div>
          <SectionIntro eyebrow="Atelier story" title="Luxury without the noise." text="We design spaces that feel inevitable: calm proportions, layered materiality, technology that disappears, and every finish chosen for how it behaves in real life." />
          <div className="space-y-5">
            {[
              ["01", "Discover", "Private briefing, lifestyle audit, spatial diagnostics, and investment direction."],
              ["02", "Compose", "AI concepts, moodboards, hand samples, and a cinematic design language."],
              ["03", "Realize", "Procurement, site coordination, AR checks, and white-glove installation."],
            ].map(([step, title, text]) => (
              <GlassCard key={step} className="grid gap-4 p-6 sm:grid-cols-[90px_1fr]" data-reveal>
                <span className="font-display text-5xl text-aureate">{step}</span>
                <div>
                  <h3 className="font-display text-3xl">{title}</h3>
                  <p className="mt-2 text-ivory/64">{text}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AiExperience() {
  const [style, setStyle] = useState("Luxury");
  const [budget, setBudget] = useState(180000);
  const [size, setSize] = useState("2,400 sq ft");
  const [color, setColor] = useState("Ivory, black, champagne gold");
  const styles = ["Modern", "Minimalist", "Scandinavian", "Luxury", "Contemporary", "Traditional"];
  return (
    <section id="ai" className="section-pad bg-pearl text-obsidian dark:bg-carbon dark:text-ivory">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="AI design experience" title="See the room before it exists." text="A concept suite that behaves like a private design assistant: upload, compare, refine, estimate, and prepare the brief for human review." />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-5" data-reveal>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative min-h-[420px] overflow-hidden rounded-lg">
                <Image src={roomImages[4]} alt="Before interior" fill className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.24em] text-ivory backdrop-blur">Before</span>
              </div>
              <div className="relative min-h-[420px] overflow-hidden rounded-lg">
                <Image src={roomImages[2]} alt="AI redesigned room" fill className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-aureate px-4 py-2 text-xs uppercase tracking-[0.24em] text-obsidian">After AI</span>
                <div className="absolute bottom-4 left-4 right-4">
                  <Button className="w-full" data-cursor="magnetic">
                    <Upload size={18} /> Upload Room Image
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {styles.map((item) => (
                <button
                  key={item}
                  onClick={() => setStyle(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${style === item ? "border-aureate bg-aureate text-obsidian" : "border-current/15 bg-white/10 hover:border-aureate"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-6" data-reveal>
            <h3 className="font-display text-4xl">AI Style Finder</h3>
            <form
              className="mt-6 space-y-5"
              onSubmit={(event: FormEvent) => {
                event.preventDefault();
              }}
            >
              <label className="block text-sm text-current/70">
                Preferred style
                <input value={style} onChange={(e) => setStyle(e.target.value)} className="mt-2 w-full rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate" />
              </label>
              <label className="block text-sm text-current/70">
                Budget
                <input type="range" min="40000" max="500000" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="mt-3 w-full accent-aureate" />
              </label>
              <label className="block text-sm text-current/70">
                Room size
                <input value={size} onChange={(e) => setSize(e.target.value)} className="mt-2 w-full rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate" />
              </label>
              <label className="block text-sm text-current/70">
                Color preference
                <input value={color} onChange={(e) => setColor(e.target.value)} className="mt-2 w-full rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate" />
              </label>
            </form>
            <div className="mt-7 rounded-lg border border-aureate/30 bg-aureate/10 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-aureate">Recommendation</p>
              <h4 className="mt-3 font-display text-3xl">{style} Heritage Suite</h4>
              <p className="mt-3 text-sm leading-7 text-current/68">
                Moodboard: smoked oak, honed marble, silk wallcovering, aged brass, sculptural lighting.
                Estimated cost: ${budget.toLocaleString()}. Suggested materials tuned for {size}.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function ArPreview() {
  const furniture = ["Sofa", "Kitchen", "Wardrobe", "Dining", "Decor"];
  return (
    <section className="section-pad bg-obsidian text-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionIntro eyebrow="AR interior preview" title="Place furniture at real scale." text="A mobile-first AR concept surface for walking the room, rotating objects, resizing furniture, and checking sight lines before procurement starts." />
          <div className="flex flex-wrap gap-3">
            {furniture.map((item) => (
              <Button key={item} variant="glass" data-cursor="magnetic">
                <Move3D size={17} /> {item}
              </Button>
            ))}
          </div>
        </div>
        <GlassCard className="relative min-h-[560px] overflow-hidden p-4" data-reveal>
          <Image src={roomImages[0]} alt="AR room preview" fill className="object-cover opacity-70" />
          <div className="absolute inset-4 rounded-lg border border-white/20" />
          <motion.div drag dragConstraints={{ left: -120, right: 120, top: -80, bottom: 120 }} className="absolute left-1/2 top-1/2 grid h-36 w-52 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-lg border border-aureate/70 bg-black/35 text-center backdrop-blur-xl">
            <Camera className="mx-auto mb-2 text-champagne" />
            <span className="text-sm uppercase tracking-[0.22em]">AR Sofa</span>
          </motion.div>
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-full bg-black/45 px-5 py-3 backdrop-blur">
            <span className="text-xs uppercase tracking-[0.24em] text-ivory/70">Drag, rotate, resize</span>
            <RotateCcw size={18} className="text-champagne" />
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("Residences");
  const filters = ["Residences", "Penthouses", "Villas", "Commercial"];
  return (
    <section id="portfolio" className="section-pad bg-ivory text-obsidian dark:bg-obsidian dark:text-ivory">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionIntro eyebrow="Portfolio" title="Rooms with memory." text="Masonry gallery with quick previews, material specifications, video walkthrough cues, timeline, budget class, and project narrative." />
          <div className="mb-14 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm transition ${filter === item ? "bg-aureate text-obsidian" : "glass"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {roomImages.map((image, index) => (
            <TiltCard key={image} className="mb-5 break-inside-avoid">
              <div className="group relative overflow-hidden rounded-lg">
                <Image src={image} alt={`Luxury interior project ${index + 1}`} width={900} height={index % 2 ? 1100 : 720} className="w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 p-6 text-ivory">
                  <p className="text-xs uppercase tracking-[0.28em] text-champagne">{filter}</p>
                  <h3 className="mt-2 font-display text-3xl">Project {String(index + 1).padStart(2, "0")}</h3>
                  <p className="mt-2 text-sm text-ivory/68">360 tour, material schedule, cost estimate, timeline, story.</p>
                </div>
                <Button size="icon" variant="glass" className="absolute right-4 top-4 opacity-0 transition group-hover:opacity-100">
                  <Maximize2 size={18} />
                </Button>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function VirtualTour() {
  const [angle, setAngle] = useState(35);
  const pan = useMotionValue(35);
  const x = useTransform(pan, [0, 100], [-80, 80]);
  useEffect(() => {
    pan.set(angle);
  }, [angle, pan]);
  return (
    <section id="tour" className="section-pad bg-carbon text-ivory">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="360 virtual tour" title="Drag through the room." text="Immersive labels, hotspots, material notes, fullscreen mode, and cinematic movement for remote decision-making." />
        <GlassCard className="relative min-h-[620px] overflow-hidden p-4" data-reveal>
          <div className="relative h-[590px] overflow-hidden rounded-lg">
            <motion.div style={{ x }} className="absolute inset-0">
              <Image src={roomImages[3]} alt="360 virtual tour room" fill className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            {[
              ["Calacatta marble", "left-[18%] top-[48%]"],
              ["Hand-rubbed brass", "left-[64%] top-[34%]"],
              ["Acoustic silk wall", "left-[48%] top-[62%]"],
            ].map(([label, pos]) => (
              <div key={label} className={`absolute ${pos}`}>
                <span className="block size-4 rounded-full bg-champagne shadow-gold-glow" />
                <span className="mt-2 block rounded-full bg-black/55 px-4 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur">{label}</span>
              </div>
            ))}
            <input aria-label="Rotate virtual tour" type="range" min="0" max="100" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="absolute bottom-7 left-1/2 w-[min(520px,80%)] -translate-x-1/2 accent-aureate" />
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const [split, setSplit] = useState(54);
  return (
    <section className="section-pad bg-pearl text-obsidian dark:bg-obsidian dark:text-ivory">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Before and after" title="Transformation with touch." text="Drag the center handle to reveal design impact with cinematic lighting and a polished comparison interface." />
        <div className="relative h-[min(760px,78vh)] overflow-hidden rounded-lg" style={{ "--split": `${split}%` } as React.CSSProperties} data-reveal>
          <Image src={roomImages[4]} alt="Before room" fill className="object-cover" />
          <div className="before-after absolute inset-0">
            <Image src={roomImages[5]} alt="After luxury room" fill className="object-cover" />
          </div>
          <div className="absolute inset-y-0 w-px bg-champagne shadow-gold-glow" style={{ left: `${split}%` }} />
          <input aria-label="Before after comparison" type="range" min="5" max="95" value={split} onChange={(e) => setSplit(Number(e.target.value))} className="absolute inset-x-8 bottom-8 accent-aureate" />
          <div className="absolute left-6 top-6 rounded-full bg-black/50 px-5 py-2 text-xs uppercase tracking-[0.25em] text-ivory backdrop-blur">Before</div>
          <div className="absolute right-6 top-6 rounded-full bg-aureate px-5 py-2 text-xs uppercase tracking-[0.25em] text-obsidian">After</div>
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  const [area, setArea] = useState(2400);
  const [budget, setBudget] = useState(220000);
  const [room, setRoom] = useState("Penthouse");
  const [style, setStyle] = useState("Luxury");
  const estimate = useMemo(() => Math.round(area * (style === "Luxury" ? 125 : 92) + budget * 0.28), [area, budget, style]);
  return (
    <section className="section-pad bg-obsidian text-ivory">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionIntro eyebrow="Cost calculator" title="Know the investment range." text="A live luxury pricing estimator for area, budget intent, room type, design style, material recommendations, timeline, and package direction." />
        <GlassCard className="p-6" data-reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm text-ivory/70">Area: {area.toLocaleString()} sq ft<input type="range" min="400" max="7000" value={area} onChange={(e) => setArea(Number(e.target.value))} className="mt-3 w-full accent-aureate" /></label>
            <label className="text-sm text-ivory/70">Budget: ${budget.toLocaleString()}<input type="range" min="25000" max="750000" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="mt-3 w-full accent-aureate" /></label>
            <select value={room} onChange={(e) => setRoom(e.target.value)} className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-ivory outline-none">
              {["Living Room", "Penthouse", "Villa", "Kitchen", "Wardrobe"].map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={style} onChange={(e) => setStyle(e.target.value)} className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-ivory outline-none">
              {["Luxury", "Modern", "Minimalist", "Traditional"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ["Estimated cost", `$${estimate.toLocaleString()}`],
              ["Timeline", `${Math.max(8, Math.round(area / 420))} weeks`],
              ["Package", `${style} ${room}`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-aureate/25 bg-aureate/10 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-champagne/70">{label}</p>
                <p className="mt-3 font-display text-3xl text-champagne">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-ivory/64">Suggested materials: honed stone, oak veneer, bronze mesh, architectural lighting, custom upholstery, hand-finished hardware.</p>
        </GlassCard>
      </div>
    </section>
  );
}

function SocialProof() {
  const logos = ["BENTON ARCH", "ASTOR HOMES", "LUXE REALTY", "ORO BUILD", "VANTA", "MONTE HOUSE"];
  return (
    <section className="overflow-hidden bg-ivory py-24 text-obsidian dark:bg-carbon dark:text-ivory">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["4.9", "Google reviews"],
            ["500+", "Projects"],
            ["10+", "Years"],
            ["26", "Awards won"],
          ].map(([value, label]) => (
            <GlassCard key={label} className="p-6 text-center">
              <p className="font-display text-5xl text-aureate">{value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-current/60">{label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
      <div className="mt-14 flex w-[200%] gap-6 marquee">
        {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
          <div key={`${logo}-${index}`} className="grid h-24 min-w-64 place-items-center rounded-lg border border-current/10 bg-white/10 text-sm tracking-[0.32em] backdrop-blur">
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section-pad bg-obsidian text-ivory">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Client testimony" title="Quiet confidence, publicly earned." text="Glass testimonial cards with video moments, star details, and slow floating movement." />
        <div className="grid gap-5 md:grid-cols-3">
          {["The final reveal felt like stepping into a private hotel suite designed around our actual life.", "Their AI previews saved months of indecision. The finished home looked even warmer.", "Procurement, site work, handover, every touchpoint felt composed and deeply premium."].map((quote, index) => (
            <GlassCard key={quote} className="float-slow p-6" style={{ animationDelay: `${index * 0.8}s` }} data-reveal>
              <div className="mb-6 flex gap-1 text-aureate">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
              <p className="font-display text-3xl leading-tight">{quote}</p>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.24em] text-ivory/58">Private Client {index + 1}</span>
                <Button size="icon" variant="glass"><Play size={16} /></Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad bg-pearl text-obsidian dark:bg-obsidian dark:text-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
        <SectionIntro eyebrow="Private consultation" title="Begin with a conversation." text="Book a design consultation, request an instant callback, connect through WhatsApp, or qualify your project with the AI assistant." />
        <GlassCard className="p-6" data-reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <input placeholder="Name" className="rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate" />
            <input placeholder="Phone" className="rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate" />
            <input placeholder="Email" className="rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate sm:col-span-2" />
            <textarea placeholder="Tell us about your residence" rows={5} className="rounded-lg border border-current/10 bg-white/10 px-4 py-3 outline-none focus:border-aureate sm:col-span-2" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button data-cursor="magnetic">Request Consultation <ChevronRight size={18} /></Button>
            <Button variant="glass" data-cursor="magnetic">WhatsApp Concierge</Button>
          </div>
          <div className="mt-6 grid h-48 place-items-center rounded-lg border border-current/10 bg-[linear-gradient(135deg,rgba(200,164,93,.22),rgba(255,255,255,.05))]">
            <span className="text-xs uppercase tracking-[0.3em] text-current/58">Interactive map preview</span>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function AiAssistant() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <GlassCard className="mb-4 w-[min(360px,calc(100vw-2.5rem))] p-5 text-ivory">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-aureate text-obsidian"><Bot size={18} /></span>
            <div>
              <p className="font-display text-2xl">ecolive AI</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ivory/50">Typing design brief...</p>
            </div>
          </div>
          <p className="rounded-lg bg-white/10 p-4 text-sm leading-6 text-ivory/72">I can recommend styles, estimate budget, qualify scope, and reserve a private appointment with the atelier director.</p>
          <div className="mt-4 flex gap-2">
            <Button className="flex-1" variant="glass"><Mic size={16} /> Voice</Button>
            <Button className="flex-1">Book</Button>
          </div>
        </GlassCard>
      )}
      <Button size="lg" onClick={() => setOpen((value) => !value)} data-cursor="magnetic">
        <Sparkles size={18} /> AI Assistant
      </Button>
    </div>
  );
}

export default function Home() {
  useLuxuryRuntime();
  return (
    <main>
      <CustomCursor />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <AiExperience />
      <ArPreview />
      <Portfolio />
      <VirtualTour />
      <BeforeAfter />
      <Calculator />
      <SocialProof />
      <Testimonials />
      <Contact />
      <AiAssistant />
    </main>
  );
}
