import Image from "next/image";
import { motion } from "framer-motion";
import type { Press } from "../../lib/data";

const PressGroup = ({
  items,
  hidden = false,
}: {
  items: Press[];
  hidden?: boolean;
}) => (
  <div
    className="flex flex-none flex-row flex-nowrap items-center gap-5 pr-5"
    aria-hidden={hidden}
  >
    {items.map((item) => (
      <div
        key={item.name}
        draggable={false}
        className="flex h-7 shrink-0 items-center justify-center select-none px-5 sm:h-7"
        title={item.name}
      >
        <Image
          src={item.image}
          alt=""
          width={224}
          height={80}
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-contain"
          style={{ filter: "url(#press-ink-filter)" }}
        />
      </div>
    ))}
  </div>
);

export const PressMarquee = ({
  items,
  delay = 0,
}: {
  items: Press[];
  delay?: number;
}) => (
  <motion.section
    aria-label="Featured in the press"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="mt-5 w-full overflow-hidden py-5 select-none"
  >
    <p className="mb-7 text-[9px] font-medium uppercase tracking-[.25em] text-[var(--deep)]">
      Featured on
    </p>

    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        <filter id="press-ink-filter" colorInterpolationFilters="sRGB">
          <feFlood floodColor="var(--ink)" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>

    <div className="press-marquee-track">
      <PressGroup items={items} />
      <PressGroup items={items} hidden />
    </div>
  </motion.section>
);
