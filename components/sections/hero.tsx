"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Code2,
  ExternalLink,
  Pause,
  Play,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const technologies = [
  "Next.js",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "AWS",
  "Tailwind CSS",
];

const previewVideo =
  "https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4";

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [showVideo, setShowVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const pointerRotateX = useSpring(0, { stiffness: 160, damping: 22 });
  const pointerRotateY = useSpring(0, { stiffness: 160, damping: 22 });
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const scrollRotate = useTransform(scrollYProgress, [0, 0.6, 1], [4, 0, -3]);
  const scrollY = useTransform(scrollYProgress, [0, 0.6, 1], [28, 0, -16]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;
    pointerRotateX.set((0.5 - relativeY) * 9);
    pointerRotateY.set((relativeX - 0.5) * 12);
  };

  const resetPointer = () => {
    pointerRotateX.set(0);
    pointerRotateY.set(0);
  };

  return (
    <section id="top" className="hero-section relative overflow-hidden">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="site-shell relative z-10 grid min-h-[760px] items-center gap-14 pb-20 pt-36 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 lg:pb-24 lg:pt-36">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="availability-pill"
          >
            <span className="availability-dot" />
            Independent product developer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-7 max-w-[740px] text-[clamp(3.35rem,8vw,6.8rem)] font-medium leading-[0.91] tracking-[-0.085em]"
          >
            I build digital products that{" "}
            <span className="text-gradient">move you forward.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 max-w-[540px] text-base leading-7 text-[var(--muted-ink)] sm:text-lg sm:leading-8"
          >
            Thoughtful web experiences for ambitious ideas — designed with care,
            engineered to scale, and built around the people who use them.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="button-primary group">
              Explore projects
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="button-secondary group"
            >
              Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[var(--muted-ink)]">
            <span className="inline-flex items-center gap-2">
              <Code2 size={15} className="text-[var(--lime)]" aria-hidden="true" />
              Product-minded engineering
            </span>
            <span className="hidden h-4 w-px bg-[var(--line)] sm:block" />
            <span>Available for select projects</span>
          </div>
        </div>

        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          style={{
            rotateX: reduceMotion ? 0 : pointerRotateX,
            rotateY: reduceMotion ? 0 : pointerRotateY,
            rotateZ: reduceMotion ? 0 : scrollRotate,
            y: reduceMotion ? 0 : scrollY,
            transformPerspective: 1100,
          }}
          className="showreel-wrap mx-auto w-full max-w-[600px] lg:ml-auto"
        >
          <div className="showreel-card tilt-card">
            <div className="showreel-topbar">
              <div className="flex items-center gap-2">
                <span className="window-dot window-dot-red" />
                <span className="window-dot window-dot-yellow" />
                <span className="window-dot window-dot-green" />
              </div>
              <span className="showreel-url">abhishek / work-preview</span>
              <button
                type="button"
                className="showreel-expand"
                onClick={() => setShowVideo(true)}
                aria-label="Expand showreel video"
              >
                <ExternalLink size={15} aria-hidden="true" />
              </button>
            </div>
            <div className="showreel-media">
              <video
                className="showreel-video"
                autoPlay={!reduceMotion}
                muted
                loop
                playsInline
                preload="none"
                poster="/projects/job-dashboard.svg"
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
                aria-label="Muted preview video of a person working at a laptop"
              >
                <source src={previewVideo} type="video/mp4" />
              </video>
              <div className="showreel-scrim" />
              <div className="showreel-caption">
                <span className="showreel-caption-kicker">
                  <span className="availability-dot" /> A glimpse behind the build
                </span>
                <span className="showreel-caption-title">
                  From first sketch
                  <br />
                  to final pixel.
                </span>
                <button
                  type="button"
                  className="showreel-play"
                  onClick={() => setShowVideo(true)}
                  aria-label="Open showreel"
                >
                  <CirclePlay size={20} aria-hidden="true" />
                  Watch preview
                </button>
              </div>
              <div className="showreel-floating-card">
                <span className="floating-icon">
                  <Code2 size={16} aria-hidden="true" />
                </span>
                <span>
                  <strong>Ideas into interfaces</strong>
                  <small>Design · Build · Refine</small>
                </span>
                <span className="floating-spark" aria-hidden="true">✳</span>
              </div>
              <Image
                src="/projects/ecommerce-detail.svg"
                alt=""
                width={160}
                height={102}
                className="showreel-mini-image"
                priority
              />
              <span className="showreel-status" aria-hidden="true">
                {videoPlaying ? <Play size={10} fill="currentColor" /> : <Pause size={10} />}
                <span>{videoPlaying ? "PREVIEW" : "PAUSED"}</span>
              </span>
            </div>
            <div className="showreel-footer">
              <span>Selected work, made with intention</span>
              <span className="flex items-center gap-1.5">
                <span className="availability-dot" />{" "}
                {String(projects.length).padStart(2, "0")} featured projects
              </span>
            </div>
          </div>
          <div className="showreel-note" aria-hidden="true">
            <span>Scroll to explore</span>
            <ArrowDown size={14} />
          </div>
        </motion.div>
      </div>

      <div className="marquee border-y border-[var(--line)] py-5">
        <div className="site-shell mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-ink)]">
            Selected toolkit
          </span>
          <span className="text-[10px] text-[var(--muted-ink)]">
            Built for ideas that move
          </span>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-9">
            {[...technologies, ...technologies].map((tech, index) => (
              <span key={`${tech}-${index}`} className="tech-item">
                <span className="tech-spark" aria-hidden="true">✳</span>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={showVideo} onOpenChange={setShowVideo}>
        <DialogContent className="project-dialog w-[min(94vw,1100px)] overflow-hidden rounded-3xl border-0 bg-black p-0 text-white sm:max-w-[1100px]">
          <DialogTitle className="sr-only">Showreel preview</DialogTitle>
          <DialogDescription className="sr-only">
            An atmospheric preview video. Project walkthroughs are available in
            the selected work section.
          </DialogDescription>
          <DialogClose
            className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/70"
            aria-label="Close showreel"
          >
            <X size={18} aria-hidden="true" />
          </DialogClose>
          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            className="aspect-video w-full object-cover"
            poster="/projects/job-dashboard.svg"
          >
            <source src={previewVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-6 pt-16 sm:p-9">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-white/60">
                Showreel
              </p>
              <p className="mt-1 text-xl font-medium sm:text-2xl">
                Thoughtful by design. Built to work.
              </p>
            </div>
            <a
              href="#work"
              onClick={() => setShowVideo(false)}
              className="hidden items-center gap-2 text-sm font-semibold text-[var(--lime)] sm:inline-flex"
            >
              Explore work <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
