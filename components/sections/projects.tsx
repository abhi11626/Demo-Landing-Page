"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  projectFilters,
  projects,
  type PortfolioProject,
  type ProjectFilter,
} from "@/data/projects";

function ProjectGrid({
  visibleProjects,
  onSelect,
}: {
  visibleProjects: PortfolioProject[];
  onSelect: (project: PortfolioProject) => void;
}) {
  return (
    <motion.div
      layout
      className="project-grid mt-8 grid gap-5 md:grid-cols-2"
    >
      <AnimatePresence mode="popLayout">
        {visibleProjects.map((project, index) => (
          <motion.button
            type="button"
            layout
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, delay: index * 0.035 }}
            className="project-card group text-left"
            onClick={() => onSelect(project)}
            aria-label={`Open ${project.title} case study`}
          >
            <span className="project-art relative block overflow-hidden">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                priority={index === 0}
              />
              <span className="project-art-overlay" />
              <Badge className="project-category-badge" variant="secondary">
                {project.eyebrow}
              </Badge>
              <span className="project-open-icon" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
              <span className="project-image-disclosure">Illustrative visual</span>
            </span>
            <span className="project-card-body">
              <span className="project-card-meta">
                <span>{project.category}</span>
                <span className="project-focus">{project.focus}</span>
              </span>
              <span className="project-card-title">{project.title}</span>
              <span className="project-card-description">{project.summary}</span>
              <span className="project-labels">
                {(project.techStack?.length
                  ? project.techStack
                  : project.labels
                ).map((label) => (
                  <span key={label} className="project-label">
                    {label}
                  </span>
                ))}
              </span>
              <span className="project-card-link">
                View project <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </span>
          </motion.button>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

function ProjectDetails({
  project,
  onStartProject,
}: {
  project: PortfolioProject;
  onStartProject: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const autoplay = useMemo(
    () => Autoplay({ delay: 4200, stopOnInteraction: true, stopOnMouseEnter: true }),
    [],
  );

  return (
    <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:p-10">
      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="section-kicker">{project.eyebrow}</p>
            <DialogTitle className="mt-3 text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
              {project.title}
            </DialogTitle>
          </div>
          <DialogClose
            className="rounded-full border border-[var(--line)] p-2 text-[var(--muted-ink)] transition hover:text-[var(--ink)]"
            aria-label="Close project details"
          >
            <X size={18} aria-hidden="true" />
          </DialogClose>
        </div>
        <DialogDescription className="max-w-2xl text-sm leading-7 text-[var(--muted-ink)]">
          {project.summary}
        </DialogDescription>
        <div className="mt-7">
          <Carousel
            aria-label={`${project.title} project screens`}
            opts={{ align: "start", loop: true }}
            plugins={reduceMotion ? [] : [autoplay]}
            className="project-gallery"
          >
            <CarouselContent>
              {project.gallery.map((image) => (
                <CarouselItem key={image.src}>
                  <div className="relative aspect-[1.55] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 top-1/2 -translate-y-1/2 border-white/40 bg-black/50 text-white hover:bg-black/70" />
            <CarouselNext className="right-3 top-1/2 -translate-y-1/2 border-white/40 bg-black/50 text-white hover:bg-black/70" />
          </Carousel>
          <p className="mt-3 text-xs text-[var(--muted-ink)]">
            Swipe or use the arrows to browse the project screens.
          </p>
          <p className="mt-2 text-[11px] text-[var(--muted-ink)]">
            Illustrative interface mockups, not production screenshots.
          </p>
        </div>
      </div>
      <aside className="flex flex-col gap-6 lg:border-l lg:border-[var(--line)] lg:pl-8">
        <div>
          <p className="detail-label">Project brief</p>
          <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">
            {project.projectBrief}
          </p>
        </div>
        <div>
          <p className="detail-label">Design approach</p>
          <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">
            {project.approach}
          </p>
        </div>
        <div>
          <p className="detail-label">Project focus</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.labels.map((label) => (
              <Badge key={label} variant="outline" className="detail-tag">
                {label}
              </Badge>
            ))}
          </div>
        </div>
        {project.architectureHighlights &&
          project.architectureHighlights.length > 0 && (
            <div>
              <p className="detail-label">Architecture highlights</p>
              <ul className="mt-3 space-y-2 pl-4 text-sm leading-6 text-[var(--muted-ink)]">
                {project.architectureHighlights.map((highlight) => (
                  <li key={highlight} className="list-disc">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        {project.techStack && project.techStack.length > 0 && (
          <div>
            <p className="detail-label">Built with</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((technology) => (
                <Badge
                  key={technology}
                  variant="outline"
                  className="detail-tag"
                >
                  {technology}
                </Badge>
              ))}
            </div>
          </div>
        )}
        {(project.liveUrl || project.demoUrl) && (
          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="button-secondary min-h-10 px-4 text-xs"
              >
                Live project <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="button-secondary min-h-10 px-4 text-xs"
              >
                Demo <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
        <DialogClose
          type="button"
          className="button-primary mt-auto w-full justify-center"
          onClick={onStartProject}
        >
          Have a similar idea? <ArrowUpRight size={16} aria-hidden="true" />
        </DialogClose>
      </aside>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const handleFilterChange = (value: string) => {
    const matchedFilter = projectFilters.find(
      (projectFilter) => projectFilter === value,
    );
    if (matchedFilter) setFilter(matchedFilter);
  };

  const visibleFor = (currentFilter: ProjectFilter) =>
    currentFilter === "All"
      ? projects
      : projects.filter((project) => project.category === currentFilter);

  const handleStartProject = () => {
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section id="work" className="section-pad">
      <div className="site-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title">
              Built for the <span className="text-gradient">real world.</span>
            </h2>
            <p className="section-copy">
              A few projects across commerce, hiring, food, and financial
              research. Open a case study to explore the visual direction.
            </p>
          </div>
          <div className="projects-heading-note hidden lg:flex">
            <Sparkles size={16} aria-hidden="true" />
            <span>Small details. Big-picture thinking.</span>
          </div>
        </div>

        <Tabs
          value={filter}
          onValueChange={handleFilterChange}
          className="mt-9"
        >
          <TabsList className="project-tabs w-full flex-wrap justify-start gap-1.5 bg-transparent p-0 sm:w-auto">
            {projectFilters.map((projectFilter) => (
              <TabsTrigger
                key={projectFilter}
                value={projectFilter}
                className="project-tab relative"
              >
                {filter === projectFilter && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="project-tab-indicator"
                    transition={{ type: "spring", stiffness: 340, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{projectFilter}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mt-3">
            {projectFilters.map((projectFilter) => (
              <TabsContent
                key={projectFilter}
                value={projectFilter}
                className="mt-0 outline-none"
              >
                <ProjectGrid
                  visibleProjects={visibleFor(projectFilter)}
                  onSelect={setSelectedProject}
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
        <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-5">
          <p className="text-xs text-[var(--muted-ink)]">
            More details can be added as project stories are finalized.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--lime)] transition hover:gap-3"
          >
            Discuss a project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="project-dialog w-[min(94vw,1120px)] overflow-hidden rounded-[26px] border p-0 sm:max-w-[1120px]"
        >
          {selectedProject && (
            <ProjectDetails
              project={selectedProject}
              onStartProject={handleStartProject}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
