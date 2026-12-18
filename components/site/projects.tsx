"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Pause,
  Play,
  Presentation,
} from "lucide-react";
import Image from "next/image";
import type { Locale, Project, ProjectsContent } from "@/data/portfolio";
import { SectionHeading } from "@/components/site/section-heading";
import { ProjectExplainer } from "@/components/site/project-explainer";
import { cn } from "@/lib/cn";

type ProjectsProps = {
  projects: Project[];
  copy: ProjectsContent;
  locale: Locale;
};

const AUTO_ROTATE_MS = 4500;

export function Projects({ projects, copy, locale }: ProjectsProps) {
  const categories = useMemo(
    () => [copy.allLabel, ...new Set(projects.map((project) => project.category))],
    [projects, copy.allLabel]
  );
  const [activeCategory, setActiveCategory] = useState(copy.allLabel);
  const [explainedProject, setExplainedProject] = useState<Project | null>(null);
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cardWidth, setCardWidth] = useState(350);
  const [cardHeight, setCardHeight] = useState(440);
  const dragRef = useRef<{ startX: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const reduced = useReducedMotion() === true;

  const isFr = locale === "fr";

  useEffect(() => {
    setActiveCategory(copy.allLabel);
  }, [copy.allLabel]);

  useEffect(() => {
    setPosition(0);
  }, [activeCategory]);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setCardWidth(width < 640 ? 248 : width < 1024 ? 304 : 350);
      setCardHeight(width < 640 ? 420 : 440);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const filteredProjects =
    activeCategory === copy.allLabel
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const count = filteredProjects.length;
  const activeIndex = count ? ((position % count) + count) % count : 0;
  const angleStep = count ? 360 / count : 0;
  const radius =
    count > 1 ? Math.round(cardWidth / (2 * Math.sin(Math.PI / count))) + 30 : 0;

  const rotate = useCallback((direction: number) => {
    setPosition((value) => value + direction);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (!count) return;
      setPosition((value) => {
        const current = ((value % count) + count) % count;
        let delta = index - current;
        if (delta > count / 2) delta -= count;
        if (delta < -count / 2) delta += count;
        return value + delta;
      });
    },
    [count]
  );

  const closeExplainer = useCallback(() => setExplainedProject(null), []);

  useEffect(() => {
    if (paused || reduced || count < 2 || explainedProject) return;
    const timer = window.setInterval(() => setPosition((value) => value + 1), AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduced, count, explainedProject]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = { startX: event.clientX, moved: false };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag && Math.abs(event.clientX - drag.startX) > 12) drag.moved = true;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 45) rotate(delta < 0 ? 1 : -1);
  };

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                activeCategory === category
                  ? "border-cyan-300 bg-cyan-50 text-cyan-800 shadow-sm"
                  : "border-slate-200 bg-white text-slate-600 hover:border-cyan-200 hover:bg-cyan-50/60 hover:text-cyan-800"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {count > 0 ? (
          <>
            <div
              className="relative mx-auto mt-10 h-[520px] w-full select-none outline-none sm:h-[560px] [perspective:1500px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                dragRef.current = null;
              }}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  rotate(-1);
                }
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  rotate(1);
                }
              }}
              style={{ touchAction: "pan-y" }}
            >
              <div
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={{
                  transform: `translateZ(-${radius}px) rotateY(${-position * angleStep}deg)`,
                  transition: reduced
                    ? "none"
                    : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {filteredProjects.map((project, index) => {
                  const raw = ((index - activeIndex + count) % count + count) % count;
                  const distance = Math.min(raw, count - raw);
                  const isActive = distance === 0;

                  return (
                    <div
                      key={project.title}
                      className={cn(
                        "absolute [transform-style:preserve-3d] [opacity:var(--card-opacity)]",
                        reduced ? "" : "transition-opacity duration-500"
                      )}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      style={
                        {
                          width: cardWidth,
                          left: `calc(50% - ${cardWidth / 2}px)`,
                          top: `calc(50% - ${cardHeight / 2}px)`,
                          height: cardHeight,
                          transform: `rotateY(${index * angleStep}deg) translateZ(${radius}px)`,
                          "--card-opacity": isActive
                            ? 1
                            : hoveredIndex === index
                              ? 0.95
                              : distance === 1
                                ? 0.5
                                : 0.2,
                          pointerEvents: distance <= 1 ? "auto" : "none",
                        } as CSSProperties
                      }
                    >
                      <article
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (suppressClickRef.current) return;
                          if (isActive) {
                            if (project.explain) setExplainedProject(project);
                          } else {
                            goTo(index);
                          }
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            if (isActive) {
                              if (project.explain) setExplainedProject(project);
                            } else {
                              goTo(index);
                            }
                          }
                        }}
                        aria-label={
                          isActive
                            ? isFr
                              ? `Explication de ${project.title}`
                              : `Explanation of ${project.title}`
                            : isFr
                              ? `Voir ${project.title}`
                              : `View ${project.title}`
                        }
                        className={cn(
                          "flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border bg-white transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                          isActive
                            ? "border-cyan-300 shadow-xl shadow-cyan-900/10"
                            : "border-slate-200 shadow-md"
                        )}
                      >
                        <div className="relative h-36 shrink-0 overflow-hidden bg-slate-100 sm:h-40">
                          {project.image ? (
                            <>
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes={`${cardWidth}px`}
                                className={cn(
                                  "transition duration-700",
                                  isActive && "scale-105",
                                  project.imageFit === "cover"
                                    ? "object-cover"
                                    : "object-contain p-3"
                                )}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                            </>
                          ) : (
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.2),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.16),transparent_28%)]" />
                          )}

                          <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/85 px-3 py-1 text-xs text-slate-700 backdrop-blur-md">
                            <span className="h-2 w-2 rounded-full bg-cyan-500" />
                            {project.category}
                          </div>
                          {isActive && project.explain ? (
                            <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-cyan-800 backdrop-blur-md">
                              <Presentation className="h-3 w-3" />
                              {isFr ? "Appuyez pour l'explication" : "Tap for explanation"}
                            </div>
                          ) : null}
                        </div>

                        <div className="flex flex-1 flex-col gap-2.5 p-4">
                          <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
                          <p className="line-clamp-2 text-sm leading-6 text-slate-600">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.slice(0, 3).map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-cyan-100 bg-cyan-50 px-2.5 py-1 text-[11px] font-medium text-cyan-700"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                            {isActive ? (
                              <>
                                {project.githubUrl ? (
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                                  >
                                    Source <Github className="h-3.5 w-3.5" />
                                  </a>
                                ) : null}
                                {project.demoUrl ? (
                                  <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                                  >
                                    Demo <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                ) : null}
                                {project.explain ? (
                                  <button
                                    type="button"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      setExplainedProject(project);
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(8,145,178,0.35)]"
                                  >
                                    <Presentation className="h-3.5 w-3.5" />
                                    {isFr ? "ME explique" : "ME explains"}
                                  </button>
                                ) : null}
                              </>
                            ) : (
                              <span className="text-xs text-slate-400">
                                {isFr ? "Cliquez pour afficher" : "Click to view"}
                              </span>
                            )}
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => rotate(-1)}
                aria-label={isFr ? "Projet précédent" : "Previous project"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => rotate(1)}
                aria-label={isFr ? "Projet suivant" : "Next project"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={
                  paused
                    ? isFr
                      ? "Reprendre la rotation"
                      : "Resume rotation"
                    : isFr
                      ? "Mettre la rotation en pause"
                      : "Pause rotation"
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          </>
        ) : null}
      </div>

      <ProjectExplainer
        project={explainedProject}
        locale={locale}
        onClose={closeExplainer}
      />
    </section>
  );
}
