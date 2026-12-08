import { motion } from "framer-motion";
import type { Project } from "../../lib/data";
import { PressMarquee } from "../shared/press-marquee";

const STAGGER = 0.2;
const DURATION = 0.65;
const EASE = [0.22, 1, 0.36, 1] as const;

export const MobileProjectDetail = ({ project }: { project: Project }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: DURATION, ease: EASE }}
    className="w-full py-20 first:pt-0 last:pb-0"
  >
    <p className="hidden mb-4 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]">
      {project.type}
    </p>

    <p className="hidden mb-3 text-[10px] uppercase tracking-[.16em] text-[var(--deep)]">
      {project.period}
    </p>

    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: DURATION,
        delay: 0,
        ease: EASE,
      }}
      className="mb-4 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]"
    >
      {project.type}
    </motion.p>

    <motion.h2
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: DURATION,
        delay: STAGGER,
        ease: EASE,
      }}
      className="mb-5 text-6xl font-black tracking-[-.1em] text-[var(--ink)] sm:text-8xl"
    >
      {project.name}
    </motion.h2>

    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 2,
        ease: EASE,
      }}
      className="mb-6 flex flex-wrap gap-2"
    >
      {project.stack.map((tag, index) => (
        <motion.span
          key={tag}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: DURATION,
            delay: STAGGER * 2 + index * 0.04,
            ease: EASE,
          }}
          className="rounded-full border border-[var(--deep)]/30 px-2.5 py-1 text-[9px] uppercase tracking-[.08em] text-[var(--deep)]"
        >
          {tag}
        </motion.span>
      ))}
    </motion.div>

    <motion.p
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 3,
        ease: EASE,
      }}
      className="mb-5 max-w-lg leading-tight font-light text-[var(--ink)]"
    >
      {project.description}
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: DURATION,
        delay: STAGGER * 4,
        ease: EASE,
      }}
      className="mb-7"
    >
      <p className="mb-2 text-sm font-semibold text-[var(--deep)]">
        Key highlights
      </p>

      <ul className="space-y-2.5">
        {project.highlights.map((highlight, index) => (
          <motion.li
            key={highlight}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: DURATION,
              delay: STAGGER * 4 + index * 0.08,
              ease: EASE,
            }}
            className="flex gap-3 text-sm leading-relaxed text-[var(--ink)]"
          >
            <span
              aria-hidden="true"
              className="mt-[.45rem] size-1.5 shrink-0 rotate-45 bg-[var(--deep)]"
            />
            <span>{highlight}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>

    {/* Project details are intentionally hidden from the selected projects view. */}
    {project.url ? (
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: DURATION,
          delay: STAGGER * 5,
          ease: EASE,
        }}
        className="inline-flex items-center gap-4 border-b border-[var(--ink)] pb-3 text-[10px] uppercase tracking-[.18em] text-[var(--deep)]"
      >
        View project <span className="text-lg">↗</span>
      </motion.a>
    ) : (
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: DURATION,
          delay: STAGGER * 5,
          ease: EASE,
        }}
        className="max-w-lg text-sm leading-relaxed text-[var(--deep)]"
      >
        {project.status}
      </motion.p>
    )}

    {project.press && (
      <PressMarquee items={project.press} delay={STAGGER * 6} />
    )}
  </motion.article>
);
