import { motion } from "framer-motion";

const education = [
  ["B.Sc in C.S.E", "East West University", "2020 - 2024"],
  ["H.S.C", "Dr. Mahbubur Rahman Mollah College", "2019"],
  ["S.S.C", "Dolairpar High School", "2017"],
];

export const Education = () => (
  <div className="max-w-5xl w-full">
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]"
    >
      03 / 04 Education
    </motion.p>
    <motion.h2
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 text-5xl font-black tracking-[-.09em] text-[var(--ink)] sm:text-7xl"
    >
      EDUCATION
    </motion.h2>
    <div>
      {education.map(([degree, school, years], index) => (
        <motion.div
          key={degree}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: 0.2 + index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`grid gap-3 py-6 sm:grid-cols-[90px_1fr_120px] ${
            index > 0 ? "border-t border-[var(--ink)]/50" : ""
          }`}
        >
          <span className="text-xs mt-1 text-[var(--deep)]">0{index + 1}</span>
          <div>
            <p className="text-lg font-semibold text-[var(--ink)]">{degree}</p>
            <p className="text-sm text-[var(--deep)]">{school}</p>
          </div>
          <span className="text-xs uppercase tracking-[.12em] my-auto text-[var(--deep)] sm:text-right">
            {years}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);
