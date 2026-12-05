import { motion } from "framer-motion";
import { CopyEmailButton } from "../shared/copy-email-button";
import { SocialLinks } from "../shared/social-links";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedLink } from "../shared/animated-link";

export const Contact = () => (
  <div className="max-w-4xl">
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 text-[10px] uppercase tracking-[.2em] text-[var(--deep)]"
    >
      Have an idea?
    </motion.p>
    <h2 className="mb-9 text-6xl font-black leading-[.85] tracking-[-.09em] text-[var(--ink)] sm:text-8xl">
      <motion.span
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        LET&apos;S MAKE SOMETHING
      </motion.span>
      <br />
      <motion.em
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block not-italic text-[var(--deep)]"
      >
        WORTH KEEPING.
      </motion.em>
    </h2>
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col md:flex-row md:items-center gap-3 md:gap-40"
    >
      <CopyEmailButton />
      <AnimatedLink
        href="https://drive.google.com/file/d/1XyWdIysAzKZrBJovNytz8t1QAnir18c4/view?usp=sharing"
        target="_blank"
        rel="noreferrer"
        showArrow
        className="group flex w-fit items-center gap-3 text-[10px] uppercase tracking-[.18em] text-[var(--deep)]"
      >
        View Resume
      </AnimatedLink>
    </motion.div>
    <SocialLinks />
  </div>
);
