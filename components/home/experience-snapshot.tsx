import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { experience } from "../../lib/data";
import { getDuration } from "../../lib/hooks/getDuration";

export const ExperienceSnapshot = () => (
  <div className="w-full">
    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        <filter id="home-press-ink-filter" colorInterpolationFilters="sRGB">
          <feFlood floodColor="var(--ink)" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>

    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex items-end justify-between"
    >
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]">
          The work so far
        </p>

        <h2 className="text-5xl font-black tracking-[-.08em] text-[var(--ink)] sm:text-7xl">
          EXPERIENCE
        </h2>
      </div>

      <Link
        href="/about?section=experience"
        className="mb-3 hidden text-[10px] uppercase tracking-[.18em] text-[var(--deep)] underline-offset-4 underline hover:no-underline sm:block"
      >
        View all
      </Link>
    </motion.div>

    <div className="flex flex-col gap-10 sm:gap-12">
      {experience.map((item, index) => (
        <motion.article
          key={`${item.company}-${item.role}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.65,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-start gap-5 sm:gap-20"
        >
          {/* Logo and duration */}
          <div className="flex w-20 shrink-0 flex-col items-start sm:w-32">
            <div className="flex h-14 w-full items-center sm:h-24">
              <Image
                src={item.companyLogo}
                alt=""
                width={120}
                height={120}
                draggable={false}
                className="pointer-events-none mb-2 h-10 w-auto max-w-full object-contain opacity-80 sm:h-14"
                style={{ filter: "url(#home-press-ink-filter)" }}
              />
            </div>

            <span className="text-[8px] uppercase leading-relaxed tracking-[.12em] text-[var(--deep)] sm:text-[9px] sm:tracking-[.16em]">
              {item.period}
            </span>

            <p className="mt-2 text-[9px] uppercase tracking-[.1em] text-[var(--deep)] sm:text-[10px] sm:tracking-[.14em]">
              {getDuration(item.startDate, item.endDate)}
            </p>
          </div>

          {/* Experience details */}
          <div className="min-w-0 flex-1 pt-3 sm:pt-5">
            <h3 className="text-xl font-medium leading-tight tracking-[-.04em] text-[var(--ink)] sm:text-4xl">
              {item.role}
            </h3>

            <p className="mt-2 text-[10px] uppercase tracking-[.12em] text-[var(--deep)] sm:mt-3 sm:text-[11px] sm:tracking-[.16em]">
              {item.company}
            </p>
          </div>
        </motion.article>
      ))}
    </div>

    <Link
      href="/about?section=experience"
      className="group mt-10 flex w-fit items-center gap-3 text-[10px] uppercase tracking-[.18em] text-[var(--deep)] sm:hidden"
    >
      Explore full experience
      <ArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
      />
    </Link>
  </div>
);
