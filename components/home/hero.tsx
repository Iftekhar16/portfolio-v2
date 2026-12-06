import { motion } from "framer-motion";

const titleLines = ["IFTEKHAR", "HOSSAIN"];

export const Hero = ({ ready }: { ready: boolean }) => (
  <div className="mx-auto">
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-3 ml-0.5 text-[10px] uppercase tracking-[.25em] text-[var(--deep)]"
    >
      Hey! It&apos;s
    </motion.p>
    <motion.h1 className="text-[clamp(3.8rem,12vw,9.5rem)] font-black leading-[.82] tracking-[-.09em] text-[var(--ink)]">
      {titleLines.map((line, lineIndex) => (
        <span
          key={line}
          className="-my-[0.08em] block overflow-hidden py-[0.08em]"
        >
          {line.split("").map((letter, letterIndex) => (
            <motion.span
              key={`${line}-${letterIndex}`}
              initial={{ opacity: 0, y: "110%" }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: "110%" }}
              transition={{
                delay: (lineIndex * 8 + letterIndex) * 0.045,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block ${lineIndex === 1 ? "text-[var(--deep)]" : ""}`}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
    <div className="mt-5 ml-.05 flex max-w-2xl flex-col justify-between gap-2 uppercase tracking-[.14em] text-[var(--deep)] lg:flex-row lg:items-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="tracking-[.01em] text-lg font-light"
      >
        Software engineer
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 0.3, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="uppercase tracking-[.1em] text-[10px]"
      >
        engineering modern web applications
      </motion.div>
    </div>
  </div>
);
