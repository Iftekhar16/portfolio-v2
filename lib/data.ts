export type Project = {
  slug: string;
  number: string;
  name: string;
  type: string;
  period: string;
  image: string;
  description: string;
  details: string;
  stack: string[];
  isArchived?: boolean;
  highlights: string[];
  accent: string;
  status?: string;
  url?: string;
  press?: Press[];
};

export type Press = {
  name: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "exambinary",
    number: "01",
    name: "Exambinary",
    type: "Ed-tech platform",
    period: "November 2025 - June 2026",
    image: "/images/dummy.png",
    description:
      "An education platform for exam creation, automated grading, lesson planning, and classroom management",
    details:
      "Developed core modules and tools for teachers to manage learning materials, exams, and recordings, alongside a dedicated parent portal for tracking student progress",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    highlights: [
      "Developed core platform modules, including the resource library and exam creation system",
      "Implemented interconnected student, teacher, and parent management workflows",
      "Built lesson planning and classroom management features to support educational operations",
    ],
    accent: "#c76c64",
    url: "https://exambinary.com/",
    press: [
      {
        name: "The Daily Campus",
        image: "/images/press/the-daily-campus.png",
      },
      {
        name: "The Business Standard",
        image: "/images/press/the-business-standard.png",
      },
      {
        name: "Janakantha",
        image: "/images/press/janakantha.png",
      },
      {
        name: "Channel 24",
        image: "/images/press/channel24.png",
      },
      {
        name: "Barta Xpress 24",
        image: "/images/press/bartaXpress24.png",
      },
      {
        name: "Kaler Kantho",
        image: "/images/press/kaler-kantho.png",
      },
      {
        name: "Prothom Alo",
        image: "/images/press/prothom-alo.png",
      },
      {
        name: "Shomokal",
        image: "/images/press/shomokal.png",
      },
    ],
  },
  {
    slug: "pawslyf",
    number: "02",
    name: "Pawslyf",
    type: "Veterinary platform",
    period: "June 2026 - Present",
    image: "/images/dummy.png",
    description:
      "A comprehensive veterinary platform spanning web, mobile, and backend systems",
    details:
      "Developing core modules including appointment booking, staff and role management, and service management. Collaborating with the team to architect and implement core workflows across the platform",
    stack: ["Next.js", "React Native", "Express.js"],
    highlights: [
      "Designed the overall system architecture and defined core application workflows",
      "Developed key modules for appointment booking, veterinary branch management, and employee administration",
      "Contributed to development and integration across web, mobile, and backend systems",
    ],
    accent: "#d78378",
    status: "Currently in development · Live demo not yet available",
  },
  {
    slug: "playrpadel",
    number: "03",
    name: "PlayrPadel",
    type: "Management portal",
    period: "November 2025 - June 2026",
    image: "/images/dummy.png",
    description:
      "A comprehensive management platform for court reservations, scheduling, and club operations",
    details:
      "Developed court booking and calendar scheduling, club and court management, and employee access control while collaborating with backend and mobile teams to deliver a scalable solution",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    highlights: [
      "Developed a comprehensive court booking and calendar scheduling system",
      "Implemented club, court, and employee management modules",
      "Worked closely with backend and mobile teams to coordinate feature development and integration",
    ],
    accent: "#ad514c",
    isArchived: true,
    status: "Project discontinued · No live demo available",
  },
  {
    slug: "cdmb",
    number: "04",
    name: "CDMB",
    type: "Institutional Website",
    period: "Personal project",
    image: "/images/dummy.png",
    description:
      "A custom web application commissioned by an academic institution in Mymensingh",
    details:
      "Architected and delivered the system using Django, Tailwind, JavaScript, MySQL, Figma, and a template created by my team and me",
    stack: ["Django", "JavaScript", "Tailwind", "MySQL", "Figma"],
    highlights: [
      "Co-developed a custom web application for an academic institution",
      "Contributed to development using Django, JavaScript, MySQL, and Tailwind CSS",
      "Collaborated with a teammate to develop the project's overall structure and design",
    ],
    accent: "#e2a39b",
    isArchived: true,
    status: "Completed project · Website no longer online",
  },
];

projects.sort((a, b) => a.number.localeCompare(b.number));
export const stack = [
  ["Next.js", "nextdotjs"],
  ["React", "react"],
  ["TypeScript", "typescript"],
  ["Tailwind CSS", "tailwindcss"],
  ["Zod", "zod"],
  ["Axios", "axios"],
  ["TanStack Query", "reactquery"],
  ["Git", "git"],
  ["VS Code", "visualstudiocode"],
  ["shadcn/ui", "shadcnui"],
  ["Figma", "figma"],
  ["Framer Motion", "framer"],
];

export const skillGroups = [
  {
    name: "Core Stack",
    items: [
      ["Next.js", "nextdotjs"],
      ["React", "react"],
      ["TypeScript", "typescript"],
      ["React Native", "react-native"],
      ["Expo", "expo"],
    ],
  },
  {
    name: "Backend & Database",
    items: [
      ["Node.js", "nodedotjs"],
      ["Express.js", "express"],
      ["MongoDB", "mongodb"],
      // ["Mongoose", "mongoose"],
    ],
  },
  {
    name: "UI & Styling",
    items: [
      ["HTML", "html5"],
      ["CSS", "css3"],
      ["Tailwind CSS", "tailwindcss"],
      ["Motion", "motion"],
      ["shadcn/ui", "shadcnui"],
    ],
  },
  {
    name: "Data & Forms",
    items: [
      ["TanStack Query", "reactquery"],
      ["Axios", "axios"],
      ["React Hook Form", "reacthookform"],
      ["Zod", "zod"],
    ],
  },
  {
    name: "Tools",
    items: [
      ["Git", "git"],
      ["VS Code", "visualstudiocode"],
      ["Figma", "figma"],
      ["Postman", "postman"],
      ["Android Studio", "androidstudio"],
    ],
  },
];

export const showcase = [
  {
    title: "Qublet",
    image: "/images/showcase/Qublet.jpg",
    href: "https://www.behance.net/gallery/198471605/Qublet",
    subtitle:
      "AI chatbot UI/UX concept focusing on fluid conversation flows and modern chat components",
  },
  {
    title: "Pharmagic",
    image: "/images/showcase/Pharmagic.jpg",
    href: "https://www.behance.net/gallery/187675127/Pharmagic",
    subtitle:
      "Pharmacy dashboard visual concept designed for clean data visualization and complex workflows",
  },
  {
    title: "Comfy",
    image: "/images/showcase/Comfy-wide.jpg",
    href: "https://www.behance.net/gallery/192180917/Comfy",
    subtitle:
      "Furniture e-commerce app UI design exploring warm visual tones and seamless shopping interactions",
  },
  {
    title: "coalesce",
    image: "/images/showcase/coalesce.jpg",
    href: "https://www.behance.net/gallery/188754099/Coalesce",
    subtitle:
      "A sleek UI concept for an educational platform, blending bold visual hierarchy with engaging hero sections",
  },
  {
    title: "PageTurner",
    image: "/images/showcase/PageTurner-wide.jpg",
    href: "https://www.behance.net/gallery/195091559/PageTurner",
    subtitle:
      "Book ordering mobile UI concept featuring clear visual hierarchy and effortless discovery flows",
  },
  {
    title: "note-nott",
    image: "/images/showcase/note-nott-wide.jpg",
    href: "https://www.behance.net/gallery/188339203/note-nott",
    subtitle:
      "Minimalist note-taking interface study emphasizing clean typography and tactile visual accents",
  },
  {
    title: "Escape",
    image: "/images/showcase/Escape-dusk.jpg",
    href: "https://www.behance.net/gallery/188469437/Escape-3D-Resort-Render",
    subtitle:
      "3D architectural resort render exploring atmospheric dusk-to-night lighting, poolside ambiance, and tropical environment",
  },
];

export const experience = [
  {
    role: "Software Engineer II",
    company: "Nexulyze",
    companyLogo: "/images/logos/nexulyze.png",
    period: "Jun 2026 - Present",
    startDate: new Date(2026, 5),
    description:
      "Developing Pawslyf across web, mobile, and backend systems, with a focus on appointment booking, staff and role management, and service management.",
  },
  {
    role: "Junior Software Engineer",
    company: "ExamBinary (formerly NeovoTech)",
    companyLogo: "/images/logos/exambinary.png",
    period: "Nov 2024 - Jun 2026",
    startDate: new Date(2024, 10),
    endDate: new Date(2026, 5),
    description:
      "Developed ExamBinary modules for exam creation, automated grading, lesson planning, classroom management, and parent progress tracking. Also developed Playr Padel's booking and management portal.",
  },
  {
    role: "Intern",
    company: "NeovoTech",
    companyLogo: "/images/logos/neovotech.png",
    period: "Aug 2024 - Nov 2024",
    startDate: new Date(2024, 7),
    endDate: new Date(2024, 10),
    description:
      "Developed and debugged modules with senior engineers, collaborated with the team using Git, and adapted to project structures and coding standards.",
  },
];
