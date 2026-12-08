import { experience } from "@/lib/data";
import { getDuration } from "@/lib/hooks/getDuration";
import { motion } from "framer-motion";
import Image from "next/image";

export const Experience = () => (
  <div className="w-full max-w-5xl">
    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        <filter id="press-ink-filter" colorInterpolationFilters="sRGB">
          <feFlood floodColor="var(--ink)" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>

    <motion.p
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]"
    >
      02 / 04 Experience
    </motion.p>

    <motion.h2
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 text-5xl font-black tracking-[-.09em] text-[var(--ink)] sm:text-7xl"
    >
      EXPERIENCE
    </motion.h2>

    <div className="relative">
      {experience.map((item, index) => (
        <motion.article
          key={item.role}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: 0.2 + index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex first:pt-0 last:border-0"
        >
          {/* <div className="relative w-8 shrink-0 self-stretch">
            <div
              className={`w-[1px] bg-[var(--ink)]/50 ${
                index === experience.length - 1
                  ? "h-[calc(100%-1.75rem)]"
                  : "h-full"
              }`}
            />

            <div className="absolute top-2.5 -left-1.5 size-3 aspect-square rounded-full bg-[var(--ink)]" />

            {index === 0 && (
              <div className="absolute top-1 -left-3 size-6 aspect-square rounded-full border border-[var(--ink)]" />
            )}
          </div> */}

          <div
            className={`mb-7 flex flex-col md:flex-row w-full gap-7 md:gap-5 pb-7 ${
              index !== experience.length - 1
                ? "border-b border-[var(--ink)]/50"
                : ""
            }`}
          >
            <div className="flex w-52 shrink-0 flex-col items-start justify-center gap-2">
              <Image
                src={item.companyLogo}
                alt=""
                width={100}
                height={100}
                draggable={false}
                className="pointer-events-none h-10 w-auto object-contain"
                style={{ filter: "url(#press-ink-filter)" }}
              />

              <span className="mt-3 text-[10px] uppercase tracking-[.14em] text-[var(--ink)]">
                {item.period}
              </span>
              <span className="text-[9px] uppercase tracking-[.1em] text-[var(--deep)]">
                {getDuration(item.startDate, item.endDate)}
              </span>
            </div>

            <div className="w-full">
              <div className="mb-1 flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                <h3 className="text-3xl font-medium tracking-[.5em] text-[var(--ink)]">
                  {item.role}
                </h3>

                {/* <span className="text-[10px] uppercase tracking-[.14em] text-[var(--deep)]">
                  {item.period}
                </span> */}
              </div>

              <p className="mb-5 text-xs tracking-[.10em] text-[var(--deep)]">
                {item.company}
              </p>

              <p className="max-w-2xl text-sm font-light leading-relaxed text-[var(--ink)]">
                {item.description}
              </p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
);
