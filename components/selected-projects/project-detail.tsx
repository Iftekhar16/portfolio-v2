import { motion } from "framer-motion";
import type { Project } from "../../lib/data";
import { Archive } from "lucide-react";
import { PressMarquee } from "../shared/press-marquee";

const STAGGER = 0.18;
const DURATION = 0.65;
const EASE = [0.22, 1, 0.36, 1] as const;

export const ProjectDetail = ({ project }: { project: Project }) => (
  <motion.section
    key={project.slug}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -24 }}
    transition={{ duration: DURATION, ease: EASE }}
    className="w-full max-w-4xl"
  >
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: 0,
        ease: EASE,
      }}
      className="mb-4 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]"
    >
      {project.type}
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: STAGGER,
        ease: EASE,
      }}
      className="relative w-fit"
    >
      <p className="text-7xl font-black tracking-[-.1em] text-[var(--ink)] sm:text-9xl">
        {project.name}
      </p>

      {project.isArchived && (
        <p className="absolute flex items-center gap-1 -top-2 -right-20 text-[10px] font-medium bg-[var(--deep)] text-[var(--primary)] rounded-full px-3 py-2">
          <Archive size={15} strokeWidth={2.5} />
          Archived
        </p>
      )}
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 2,
        ease: EASE,
      }}
      className="mb-8 flex flex-wrap gap-1"
    >
      {project.stack.map((tag, index) => (
        <motion.span
          key={tag}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: DURATION,
            delay: STAGGER * 2 + index * 0.04,
            ease: EASE,
          }}
          className="rounded-full border border-[var(--deep)]/30 bg-[var(--bg)]/50 px-3 py-1.5 text-[9px] uppercase tracking-[.1em] text-[var(--deep)]"
        >
          {tag}
        </motion.span>
      ))}
    </motion.div>

    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 3,
        ease: EASE,
      }}
      className="mb-8 max-w-2xl text-lg font-light leading-tight text-[var(--ink)]"
    >
      {project.description}
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 4,
        ease: EASE,
      }}
      className="mb-7 max-w-2xl"
    >
      <p className="mb-2 text-sm font-semibold text-[var(--deep)]">
        Key highlights
      </p>

      <ul className="space-y-2">
        {project.highlights.map((highlight, index) => (
          <motion.li
            key={highlight}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: DURATION,
              delay: STAGGER * 4 + index * 0.08,
              ease: EASE,
            }}
            className="flex gap-3 font-light leading-relaxed text-[var(--ink)]"
          >
            <span
              aria-hidden="true"
              className="size-1.5 mt-2.5 shrink-0 rotate-45 bg-[var(--deep)]"
            />
            <span>{highlight}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>

    {/* Project details are intentionally hidden from the selected projects view. */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 5,
        ease: EASE,
      }}
    >
      {project.url ? (
        <motion.a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: DURATION,
            delay: STAGGER * 5,
            ease: EASE,
          }}
          className="group inline-flex items-center gap-2 border-b border-[var(--ink)] pb-2 text-[10px] uppercase tracking-[.18em] text-[var(--deep)]"
        >
          <span className="mt-1">View project</span>
          <span className="transition-transform text-lg duration-300 group-hover:translate-x-1">
            ↗
          </span>
        </motion.a>
      ) : (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: DURATION,
            delay: STAGGER * 5,
            ease: EASE,
          }}
          className="max-w-2xl text-sm leading-relaxed text-[var(--deep)]/70"
        >
          {project.status}
        </motion.p>
      )}
    </motion.div>

    {project.press && (
      <PressMarquee items={project.press} delay={STAGGER * 6} />
    )}
  </motion.section>
);
