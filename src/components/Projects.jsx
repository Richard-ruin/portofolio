import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Twilight from "../scenes/Twilight";
import Reveal from "./Reveal";
import { projects } from "../content";

function Glyph({ index }) {
  return (
    <div
      className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-glow/15"
      style={{
        background:
          "radial-gradient(circle at 50% 46%, rgba(92,242,214,0.16), rgba(8,29,54,0.35) 62%, rgba(5,34,56,0.15) 100%)",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 320 256" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="rgba(92,242,214,0.22)">
          <circle cx="160" cy="120" r="34" />
          <circle cx="160" cy="120" r="62" strokeOpacity="0.7" />
          <circle cx="160" cy="120" r="92" strokeOpacity="0.45" strokeDasharray="3 7" />
          <circle cx="160" cy="120" r="124" strokeOpacity="0.25" strokeDasharray="1 9" />
        </g>
        <circle cx="160" cy="120" r="6" fill="#5cf2d6" />
        <circle cx="160" cy="120" r="18" fill="#5cf2d6" opacity="0.12" />
        <g stroke="rgba(228,246,250,0.35)" fill="none" strokeWidth="1.5">
          <path d="M0 120 H126" />
          <path d="M194 120 H320" />
        </g>
      </svg>
      <span className="absolute right-4 top-3 font-mono text-[0.75rem] tracking-[0.22em] text-mist/60">
        {index}
      </span>
    </div>
  );
}

function FeaturedCard({ project, t, lang }) {
  return (
    <article className="panel relative overflow-hidden p-6 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <span className="chip" style={{ borderColor: "rgba(92,242,214,0.4)", color: "#5cf2d6" }}>
            {t.projects.featured}
          </span>

          <h3 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
            {project.name}
          </h3>

          <p className="mt-4 max-w-xl text-pretty text-[0.9375rem] leading-relaxed text-mist/75">
            {project.summary[lang]}
          </p>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="label-mono">{t.projects.role}</dt>
              <dd className="mt-1 text-sm text-mist/85">{project.role[lang]}</dd>
            </div>
            <div>
              <dt className="label-mono">{t.projects.status}</dt>
              <dd className="mt-1 text-sm text-mist/85">{project.status[lang]}</dd>
            </div>
          </dl>

          {project.tech?.length ? (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className="btn btn-glow" href={`#/p/${project.slug}`}>
              {t.projects.detail}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="btn btn-ghost-light"
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaGithub aria-hidden="true" />
              {t.projects.openRepo}
            </a>
          </div>
        </div>

        <Glyph index="01" />
      </div>
    </article>
  );
}

function ProjectCard({ project, t, lang }) {
  return (
    <article className="panel flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">
          {project.name}
        </h3>
        <span className="label-mono max-w-[9rem] text-right leading-relaxed text-mist/65">
          {project.status[lang]}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-mist/75">{project.summary[lang]}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        <a className="link-quiet text-sm text-glow" href={`#/p/${project.slug}`}>
          {t.projects.detail}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <a
          className="link-quiet text-sm text-mist/60 hover:text-mist"
          href={project.repo}
          target="_blank"
          rel="noreferrer noopener"
        >
          <FaGithub aria-hidden="true" />
          {t.projects.repo}
        </a>
      </div>
    </article>
  );
}

export default function Projects({ t, lang }) {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="zone-projects section py-20 md:py-28">
      <Twilight />

      <div className="shell">
        <Reveal>
          <p className="kicker">{t.projects.kicker}</p>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="lede">{t.projects.intro}</p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {featured.map((project) => (
            <Reveal key={project.slug}>
              <FeaturedCard project={project} t={t} lang={lang} />
            </Reveal>
          ))}

          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={index * 90} className="h-full">
                <ProjectCard project={project} t={t} lang={lang} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
