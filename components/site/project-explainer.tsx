"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import type { Locale, Project } from "@/data/portfolio";
import { MascotAvatar } from "@/components/site/mascot-me";
import { cn } from "@/lib/cn";

type ProjectExplainerProps = {
  project: Project | null;
  locale: Locale;
  onClose: () => void;
};

const AUTO_CLOSE_MS = 30000;
const POINT_INTERVAL_MS = 3200;

export function ProjectExplainer({ project, locale, onClose }: ProjectExplainerProps) {
  const reducedMotion = useReducedMotion();
  const reduced = reducedMotion === true;
  const [pointIndex, setPointIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [pose, setPose] = useState<"in" | "out">("in");
  const closeTimerRef = useRef<number | null>(null);
  const pointTimerRef = useRef<number | null>(null);
  const poseTimerRef = useRef<number | null>(null);

  const isFr = locale === "fr";

  useEffect(() => {
    if (!project) return;
    setPointIndex(0);
    setImageIndex(0);
    setPose("in");

    if (typeof document !== "undefined") {
      document.body.dataset.projectExplainerOpen = "1";
      window.dispatchEvent(new Event("project-explainer-toggle"));
    }

    const total = (project.explain?.points?.length ?? 0) + 2;
    pointTimerRef.current = window.setInterval(() => {
      setPointIndex((index) => (index < total - 1 ? index + 1 : index));
    }, POINT_INTERVAL_MS);

    if (!reduced) {
      poseTimerRef.current = window.setInterval(() => {
        setPose((p) => (p === "in" ? "out" : "in"));
      }, 4200);
    }

    closeTimerRef.current = window.setTimeout(onClose, AUTO_CLOSE_MS);

    return () => {
      if (pointTimerRef.current !== null) window.clearInterval(pointTimerRef.current);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (poseTimerRef.current !== null) window.clearInterval(poseTimerRef.current);
      if (typeof document !== "undefined") {
        delete document.body.dataset.projectExplainerOpen;
        window.dispatchEvent(new Event("project-explainer-toggle"));
      }
    };
  }, [project, onClose, reduced]);

  const explain = project?.explain;
  const images = explain?.images ?? [];
  const total = (explain?.points?.length ?? 0) + 2;
  const currentPoint = pointIndex === 0 ? null : explain?.points[pointIndex - 1];
  const isDone = pointIndex >= total - 1;
  const isTalking = !isDone;
  const mascotX = pose === "in" ? 0 : -18;
  const mascotY = pose === "in" ? 0 : 10;
  const mascotScale = pose === "in" ? 1 : 0.78;

  useEffect(() => {
    if (images.length > 0) setImageIndex(pointIndex % images.length);
  }, [pointIndex, images.length]);

  const showImage = useCallback(
    (direction: number) => {
      setImageIndex((index) => (index + direction + images.length) % images.length);
    },
    [images.length]
  );

  if (!project) return null;

  const areas = [
    ...(explain?.points ?? []).map((point) => ({ label: point, type: "point" as const })),
  ];

  return (
    <AnimatePresence>
      <motion.div
        key={project.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/45 p-3 backdrop-blur-md sm:p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={isFr ? `Explication du projet ${project.title}` : `Explanation of ${project.title}`}
      >
        <motion.div
          initial={{ scale: 0.9, y: 16 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 10 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          onClick={(event) => event.stopPropagation()}
          className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/20"
        >
          {/* En-tête */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-bold text-white">
                {project.title
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                <p className="text-xs text-slate-500">
                  {isFr ? "ME t'explique ce projet" : "ME explains this project"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={isFr ? "Fermer" : "Close"}
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4 sm:p-6">
            {/* Galerie d'images de l'application */}
            {images.length > 0 ? (
              <div
                className="relative h-60 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-72"
                aria-label={isFr ? "Aperçus de l'application" : "App previews"}
              >
                <div
                  className="flex h-full"
                  style={{
                    transform: `translateX(-${imageIndex * 100}%)`,
                    transition: reduced ? "none" : "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {images.map((src, index) => (
                    <div key={`${src}-${index}`} className="relative h-full w-full shrink-0 p-2 sm:p-3">
                      <Image
                        src={src}
                        alt={`${project.title} — ${isFr ? "aperçu" : "preview"} ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 90vw, 42rem"
                        className="object-contain drop-shadow-sm"
                      />
                    </div>
                  ))}
                </div>

                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-700 backdrop-blur-md">
                  <Images className="h-3 w-3" />
                  {isFr ? "L'app en images" : "The app in pictures"}
                </div>

                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => showImage(-1)}
                      aria-label={isFr ? "Image précédente" : "Previous image"}
                      className="absolute left-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-white hover:text-cyan-700"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showImage(1)}
                      aria-label={isFr ? "Image suivante" : "Next image"}
                      className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-white hover:text-cyan-700"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {images.map((src, index) => (
                        <button
                          key={`${src}-dot-${index}`}
                          type="button"
                          onClick={() => setImageIndex(index)}
                          aria-label={`${isFr ? "Image" : "Image"} ${index + 1}`}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-300",
                            index === imageIndex
                              ? "w-5 bg-cyan-600"
                              : "w-1.5 bg-slate-300 hover:bg-slate-400"
                          )}
                        />
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            ) : null}

            {/* Corps : tableau blanc */}
            <div className={cn("relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-[inset_0_1px_12px_rgba(15,23,42,0.04)]", images.length > 0 && "mt-4")}>
              {/* Bandeau supérieur tableau */}
              <div className="flex h-6 items-center justify-end gap-2 border-b border-slate-200 bg-white px-4">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>

              <div className="min-h-64 p-5 pb-16 sm:min-h-72 sm:p-7 sm:pb-20">
                {/* Ligne + règle */}
                <div className="relative">
                  <div className="flex items-start gap-3">
                    <span className="mt-2 flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(8,145,178,0.5)]" />
                    <div className="flex-1 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
                      {/* Intro */}
                      <AnimatePresence mode="wait">
                        {pointIndex === 0 && explain?.intro ? (
                          <motion.p
                            key="intro"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.4 }}
                            className="font-medium text-slate-900"
                          >
                            {explain.intro}
                          </motion.p>
                        ) : isDone ? (
                          <motion.p
                            key="outro"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.4 }}
                            className="font-medium text-emerald-700"
                          >
                            {explain?.outro}
                          </motion.p>
                        ) : currentPoint ? (
                          <motion.p
                            key={`point-${pointIndex}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.4 }}
                            className="text-slate-700"
                          >
                            {currentPoint}
                          </motion.p>
                        ) : null}
                      </AnimatePresence>
                    </div>

                    {/* Règle qui pointe ---> */}
                    {!reduced && pointIndex > 0 && !isDone ? (
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="relative mt-2 hidden shrink-0 sm:block"
                      >
                        <motion.div
                          animate={{ rotate: [-4, 4, -4] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                          className="flex items-center gap-0"
                        >
                          <span className="h-1.5 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_12px_rgba(8,145,178,0.35)]" />
                          <span className="-ml-1 h-0 w-0 border-y-[6px] border-l-[8px] border-y-transparent border-l-cyan-500" />
                        </motion.div>
                      </motion.div>
                    ) : null}
                  </div>
                </div>
              </div>

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-3 z-10 origin-bottom-right scale-[0.82] sm:bottom-3 sm:right-4 sm:scale-100"
                animate={reduced ? { opacity: 1 } : { opacity: pose === "in" ? 1 : 0, x: mascotX, y: mascotY, scale: mascotScale }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                <div className="relative">
                  <MascotAvatar
                    size="md"
                    reduced={reduced}
                    eyes={isDone ? "happy" : "normal"}
                    mouth={isTalking ? "talk" : "smile"}
                    blush={isDone}
                    wave={isTalking && pose === "in"}
                    talking={isTalking}
                    walking={false}
                    hopKey={pointIndex}
                    eyeOffset={{ x: -2, y: 0 }}
                  />
                  {!reduced && isTalking && pose === "in" ? (
                    <motion.span
                      animate={{ x: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -left-7 top-5 flex items-center"
                    >
                      <span className="h-1 w-5 rounded-full bg-cyan-500/70" />
                      <span className="-ml-0.5 h-0 w-0 border-y-[4px] border-r-[6px] border-y-transparent border-r-cyan-500/70" />
                    </motion.span>
                  ) : null}
                </div>
              </motion.div>
            </div>

            {/* Points listés en bas */}
            <div className="mt-4 grid gap-1.5">
              {areas.map((area, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1 text-xs transition",
                    index === pointIndex - 1
                      ? "bg-cyan-50 text-cyan-800"
                      : index < pointIndex - 1
                        ? "text-slate-400"
                        : "text-slate-400"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      index === pointIndex - 1 ? "bg-cyan-500" : "bg-slate-300"
                    )}
                  />
                  <span className="line-clamp-1">{area.label}</span>
                </div>
              ))}
            </div>

            {/* Barre de progression */}
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                animate={{ width: `${((pointIndex + 1) / total) * 100}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
