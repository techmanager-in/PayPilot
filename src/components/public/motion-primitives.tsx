'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Glasses,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function RevealBlock({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * KokonutUI-inspired 3D interactive tilt card with compositor-only transforms
 * and subtle radial light sheen. Automatically disables tilt for reduced motion.
 */
export function Tilt3DCard({
  children,
  className,
  glowColor = 'rgba(0, 149, 235, 0.14)',
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((0.5 - py) * 9);
    rawY.set((px - 0.5) * 9);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={cn(
          'group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-950/10',
          className
        )}
      >
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

const ROTATING_INDUSTRIES = [
  'Optical & Eyewear',
  'Retail & FMCG',
  'Manufacturing & Labs',
  'Corporate Leadership',
];

/**
 * Animated industry pill with explicit WCAG 2.2.2 pause/play control
 * and reduced-motion static support.
 */
export function AnimatedIndustryPill() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_INDUSTRIES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 py-1 pl-3.5 pr-1.5 text-xs font-semibold text-[#0A2259] shadow-xs backdrop-blur-xs">
      <Sparkles className="h-3.5 w-3.5 text-[#0095EB]" aria-hidden="true" />
      <span className="text-slate-500">Specialised in:</span>
      <span className="relative inline-flex min-w-[145px] items-center overflow-hidden text-[#0095EB]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ROTATING_INDUSTRIES[index]}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {ROTATING_INDUSTRIES[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play industry highlights' : 'Pause industry highlights'}
        className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0A2259] cursor-pointer"
      >
        {paused ? (
          <Play className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Pause className="h-3 w-3" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

/**
 * Interactive 3D-layered Hero visual showcase highlighting People Pilot's
 * flagship Optical & Eyewear specialisation and structured hiring workflow.
 */
export function HeroOpticalShowcase3D() {
  return (
    <Tilt3DCard
      className="border-blue-100 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0A2259] p-6 text-white shadow-2xl shadow-blue-950/20"
      glowColor="rgba(56, 189, 248, 0.22)"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30">
            <Glasses className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
              Flagship Vertical
            </p>
            <p className="text-sm font-bold text-white">
              Optical &amp; Eyewear Recruitment
            </p>
          </div>
        </div>
        <span className="rounded-full bg-orange-500/20 px-2.5 py-1 text-[11px] font-semibold text-orange-300 ring-1 ring-orange-400/30">
          Hire • Build • Grow
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {[
          {
            title: 'Optometry & Clinical',
            desc: 'Optometrists, Contact Lens & Refraction Specialists',
          },
          {
            title: 'Optical Retail Teams',
            desc: 'Store Managers, Consultants & Cluster Managers',
          },
          {
            title: 'Lens & Lab Experts',
            desc: 'Ophthalmic Lens Specialists, Lab & QC Teams',
          },
          {
            title: 'Multi-Industry Reach',
            desc: 'Retail & FMCG, Manufacturing & Corporate Roles',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-xs transition-colors hover:bg-white/14"
          >
            <p className="text-xs font-semibold text-sky-300">{card.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-blue-100/90">
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/12 p-3.5">
        <div className="flex items-start gap-2.5">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-white">
              People-First Screening &amp; Shortlisting
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-blue-100/90">
              Every requirement is matched on real industry expertise,
              location alignment, and long-term fit.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-sky-200">
        <span>Dedicated Specialist Division</span>
        <span className="inline-flex items-center gap-1 font-semibold text-white">
          Explore Optical Division
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Tilt3DCard>
  );
}

export function InteractiveProcessTimeline({
  steps,
}: {
  steps: { step: string; title: string; detail: string }[];
}) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  if (!activeStep) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Recruitment process steps"
      >
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                isActive
                  ? 'text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-[#0A2259]'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="process-step-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-[#0A2259]"
                />
              )}
              <span className="relative z-10 font-mono text-[11px] opacity-80">
                {item.step}
              </span>
              <span className="relative z-10">{item.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50/70 to-sky-50/40 p-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A2259] font-mono text-xs font-bold text-white">
              {activeStep.step}
            </span>
            <h3 className="text-lg font-bold text-[#0A2259]">
              {activeStep.title}
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            {activeStep.detail}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function IndustryCarousel({
  items,
}: {
  items: { slug: string; shortTitle: string; image: string }[];
}) {
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Scroll industries left"
        className="absolute -left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#08255A] shadow-md transition-colors hover:bg-blue-50 md:inline-flex cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <div
        ref={scrollerRef}
        className="grid grid-flow-col auto-cols-[72%] gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:auto-cols-[44%] md:grid-flow-row md:grid-cols-5 md:overflow-visible md:pb-0"
      >
        {items.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className="group snap-start overflow-hidden rounded-2xl border border-blue-100/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0095EB]/50 hover:shadow-lg hover:shadow-blue-950/10"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <Image
                src={ind.image}
                alt={ind.shortTitle}
                fill
                sizes="(max-width: 768px) 260px, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-bold text-[#08255A]">
                {ind.shortTitle}
              </span>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0095EB]"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Scroll industries right"
        className="absolute -right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#08255A] shadow-md transition-colors hover:bg-blue-50 md:inline-flex cursor-pointer"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

const HERO_DOTS = [
  { left: '22%', top: '72%', size: 8, delay: 0, color: 'bg-[#0095EB]/70' },
  { left: '29%', top: '58%', size: 5, delay: 0.4, color: 'bg-[#1D6CE0]/60' },
  { left: '34%', top: '84%', size: 6, delay: 0.8, color: 'bg-[#4F46E5]/55' },
  { left: '41%', top: '48%', size: 5, delay: 0.2, color: 'bg-[#0095EB]/55' },
  { left: '48%', top: '88%', size: 7, delay: 0.6, color: 'bg-[#1D6CE0]/70' },
  { left: '54%', top: '54%', size: 11, delay: 0.1, color: 'bg-[#2563EB]/75' },
  { left: '60%', top: '78%', size: 6, delay: 0.5, color: 'bg-[#0095EB]/65' },
  { left: '66%', top: '62%', size: 8, delay: 0.9, color: 'bg-[#4F46E5]/60' },
  { left: '73%', top: '74%', size: 5, delay: 0.3, color: 'bg-[#1D6CE0]/60' },
  { left: '78%', top: '86%', size: 7, delay: 0.7, color: 'bg-[#0095EB]/55' },
];

export function HeroFloatingDots() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 top-28 overflow-hidden"
    >
      {HERO_DOTS.map((dot, idx) => (
        <motion.span
          key={idx}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          animate={
            prefersReduced
              ? undefined
              : {
                  y: [0, -10, 0],
                  opacity: [0.65, 1, 0.65],
                }
          }
          transition={{
            duration: 4 + (idx % 3),
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={cn('absolute rounded-full', dot.color)}
        />
      ))}
    </div>
  );
}


