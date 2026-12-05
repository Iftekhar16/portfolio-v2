import Link from "next/link";
import { projects } from "../../lib/data";

type SeoContentProps = {
  page: "home" | "about" | "projects";
};

/**
 * A small, server-rendered content index for crawlers that do not execute the
 * viewport-dependent client UI. It mirrors the important links and facts in
 * the visual portfolio without changing the design.
 */
export const SeoContent = ({ page }: SeoContentProps) => {
  if (page === "about") {
    return (
      <section className="sr-only" aria-label="About Md. Iftekhar Hossain">
        <h1>About Md. Iftekhar Hossain</h1>
        <p>
          Md. Iftekhar Hossain is a software engineer who builds modern web,
          mobile, and backend applications.
        </p>
        <p>
          His core technologies include Next.js, React, React Native,
          TypeScript, Node.js, Express.js, MongoDB, and Tailwind CSS.
        </p>
        <nav aria-label="Portfolio pages">
          <Link href="/">Iftekhar Hossain portfolio home</Link>
          <Link href="/selected-projects">Selected projects by Iftekhar Hossain</Link>
        </nav>
      </section>
    );
  }

  if (page === "projects") {
    return (
      <section className="sr-only" aria-label="Selected projects by Md. Iftekhar Hossain">
        <h1>Selected projects by Md. Iftekhar Hossain</h1>
        <p>
          Explore software engineering projects built and developed by Iftekhar
          Hossain across education, veterinary, booking, and institutional
          platforms.
        </p>
        <ul>
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link href={`/selected-projects?project=${index}`}>
                {project.name}: {project.description}
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="Portfolio pages">
          <Link href="/">Iftekhar Hossain portfolio home</Link>
          <Link href="/about">About Md. Iftekhar Hossain</Link>
        </nav>
      </section>
    );
  }

  return (
    <section className="sr-only" aria-label="Iftekhar Hossain portfolio">
      <h1>Md. Iftekhar Hossain — Software Engineer</h1>
      <p>
        Iftekhar Hossain is a software engineer specializing in Next.js, React,
        React Native, TypeScript, and Express.js. This is his personal portfolio
        of production web, mobile, and backend applications.
      </p>
      <nav aria-label="Portfolio pages">
        <Link href="/about">About Md. Iftekhar Hossain</Link>
        <Link href="/selected-projects">Selected projects by Iftekhar Hossain</Link>
      </nav>
    </section>
  );
};
