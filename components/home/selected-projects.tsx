"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "../../lib/data";
import { AnimatedLink } from "../shared/animated-link";

export const SelectedProjects = () => (
  <div>
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex items-end justify-between"
    >
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]">
          Coding Work
        </p>
        <h2 className="text-5xl font-black tracking-[-.08em] text-[var(--ink)] sm:text-7xl">
          SELECTED PROJECTS
        </h2>
      </div>
      <div className="hidden sm:block">
        <AnimatedLink
          href="/selected-projects?project=0"
          className="hidden mb-3 text-[10px] uppercase tracking-[.18em] text-[var(--deep)] sm:block"
        >
          View all
        </AnimatedLink>
      </div>
    </motion.div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project, index) => (
        <Link href={`/selected-projects?project=${index}`} key={project.slug}>
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 1,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg)]/50 p-5 text-[var(--ink)] shadow-[0_12px_30px_rgb(0_0_0/6%)] transition-colors duration-300"
          >
            <div className="z-10">
              <div className="mb-12 flex justify-between text-[9px] uppercase tracking-[.15em] text-[var(--deep)]">
                <span>{project.number}</span>
                <span className="text-right">
                  {project.type}
                  <br />
                  {/* {project.period} */}
                </span>
              </div>
              <h3 className="mb-3 text-4xl font-black tracking-[-.06em] text-[var(--ink)]">
                {project.name}
              </h3>
              <p className="text-sm font-light leading-relaxed text-[var(--deep)]">
                {project.description}
              </p>
            </div>

            <div className="mt-5 z-10">
              <div className="mb-5 flex flex-wrap gap-1.5">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--deep)]/25 px-2 py-1 text-[9px] uppercase tracking-[.08em] text-[var(--deep)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-[var(--deep)]/20 pt-3 text-[9px] uppercase tracking-[.15em] text-[var(--deep)]">
                <span>View project</span>
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            </div>
          </motion.article>
        </Link>
      ))}
    </div>
    <AnimatedLink
      href="/selected-projects?project=0"
      className="group mt-10 flex w-fit items-center gap-3 text-[10px] uppercase tracking-[.18em] text-[var(--deep)] sm:hidden"
    >
      Explore all projects
    </AnimatedLink>
  </div>
);
