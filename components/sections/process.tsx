"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Blocks,
  Compass,
  Rocket,
  Wrench,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    copy: "We get aligned on the audience, the problem, and what a good result should look like.",
    prompt: "Listen first",
  },
  {
    number: "02",
    title: "Shape",
    icon: Blocks,
    copy: "Turn the brief into a clear structure, key screens, and a buildable plan.",
    prompt: "Make the path clear",
  },
  {
    number: "03",
    title: "Build",
    icon: Wrench,
    copy: "Create in focused iterations, sharing progress and decisions as the product takes shape.",
    prompt: "Craft with care",
  },
  {
    number: "04",
    title: "Launch",
    icon: Rocket,
    copy: "Polish the details, check the experience across devices, and get ready to ship.",
    prompt: "Ship with confidence",
  },
];

export function Process() {
  const reduceMotion = useReducedMotion();
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 4800,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
      }),
    [],
  );

  return (
    <section id="process" className="section-pad process-section">
      <div className="site-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">The process</p>
            <h2 className="section-title">
              A clear path from{" "}
              <span className="text-gradient">first thought to launch.</span>
            </h2>
          </div>
          <p className="section-copy max-w-[370px] lg:mt-8">
            No mystery handoffs. Just a collaborative rhythm, thoughtful
            decisions, and visible progress at every step.
          </p>
        </div>
        <div className="process-carousel-wrap mt-10">
          <Carousel
            aria-label="Project delivery process"
            opts={{ align: "start", loop: true }}
            plugins={reduceMotion ? [] : [autoplay]}
            className="process-carousel"
          >
            <CarouselContent className="-ml-3 md:-ml-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <CarouselItem
                    key={step.number}
                    className="basis-[88%] pl-3 sm:basis-[62%] md:basis-1/2 md:pl-4 lg:basis-1/3"
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.42, delay: index * 0.07 }}
                      className="process-card"
                    >
                      <div className="flex items-center justify-between">
                        <span className="process-icon">
                          <Icon size={21} aria-hidden="true" />
                        </span>
                        <span className="process-number">{step.number}</span>
                      </div>
                      <div className="process-flowline" aria-hidden="true">
                        <span />
                        <ArrowRight size={14} />
                      </div>
                      <p className="process-prompt">{step.prompt}</p>
                      <h3>{step.title}</h3>
                      <p className="process-copy">{step.copy}</p>
                    </motion.article>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="mt-5 flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs text-[var(--muted-ink)]">
                <ArrowDown size={13} className="rotate-[-90deg]" aria-hidden="true" />
                Drag to explore the process
              </p>
              <div className="relative flex gap-2">
                <CarouselPrevious className="static translate-y-0 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-raised)]" />
                <CarouselNext className="static translate-y-0 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-raised)]" />
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
