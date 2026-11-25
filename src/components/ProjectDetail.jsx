import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import DetailScene from "../scenes/DetailScene";
import { profile } from "../content";

export default function ProjectDetail({ project, t, lang }) {
  const backLink = (
    <a href="#projects" className="link-quiet text-sm text-mist/70 hover:text-mist">
      <ArrowLeft size={15} aria-hidden="true" />
      {t.detail.back}
    </a>
  );

  if (!project) {
    return (
      <main id="main" tabIndex={-1} className="zone-detail section flex min-h-[100svh] items-center py-32">
        <div className="shell">
          <div className="panel max-w-xl p-8">
            <h1 className="text-2xl font-semibold tracking-tight">{t.detail.notFoundTitle}</h1>
            <p className="mt-3 text-sm leading-relaxed text-mist/70">{t.detail.notFoundBody}</p>
            <a className="btn btn-glow mt-6" href="#top">
              {t.detail.backHome}
            </a>
          </div>
        </div>
      </main>
    );
  }

  const detail = project.detail?.[lang] ?? { overview: "", features: [], tech: [] };

  return (
    <main id="main" tabIndex={-1} className="zone-detail section min-h-[100svh] pb-24 pt-28 md:pt-32">
      <DetailScene />

      <div className="shell">
        {backLink}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.featured ? (
            <span className="chip" style={{ borderColor: "rgba(92,242,214,0.4)", color: "#5cf2d6" }}>
              {t.projects.featured}
            </span>
          ) : null}
          <span className="label-mono">{project.status[lang]}</span>
        </div>

        <h1 className="mt-4 max-w-[18ch] text-balance text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          {project.name}
        </h1>

        <p className="lede max-w-2xl">{project.summary[lang]}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div className="space-y-10">
            <section>
              <h2 className="label-mono text-glow/85">{t.detail.overview}</h2>
              <p className="mt-3 max-w-2xl text-[1.0625rem] leading-[1.75] text-mist/80">
                {detail.overview}
              </p>
            </section>

            {project.detailPending ? (
              <section
                className="rounded-3xl border border-dashed border-glow/30 bg-glow/[0.05] p-6"
                aria-labelledby="pending-title"
              >
                <h2 id="pending-title" className="text-lg font-semibold text-glow">
                  {t.detail.pendingTitle}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist/70">
                  {t.detail.pendingBody}
                </p>
              </section>
            ) : (
              <>
                {detail.features?.length ? (
                  <section>
                    <h2 className="label-mono text-glow/85">{t.detail.features}</h2>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {detail.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-mist/80"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-glow/70" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                {detail.tech?.length ? (
                  <section>
                    <h2 className="label-mono text-glow/85">{t.detail.tech}</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      {detail.tech.map((group) => (
                        <div key={group.label} className="panel p-4">
                          <h3 className="label-mono">{group.label}</h3>
                          <ul className="mt-2.5 flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <li key={item} className="chip">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null}
              </>
            )}
          </div>

          <aside className="panel h-fit p-6">
            <dl className="space-y-4">
              <div>
                <dt className="label-mono">{t.detail.role}</dt>
                <dd className="mt-1 text-sm text-mist/85">{project.role[lang]}</dd>
              </div>
              <div>
                <dt className="label-mono">{t.detail.status}</dt>
                <dd className="mt-1 text-sm text-mist/85">{project.status[lang]}</dd>
              </div>
            </dl>

            <a
              className="btn btn-glow mt-6 w-full"
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaGithub aria-hidden="true" />
              {t.projects.openRepo}
            </a>

            <p className="mt-4 font-mono text-[0.625rem] leading-relaxed text-mist/60">
              {profile.githubUser}/{project.repo.split("/").pop()}
            </p>
          </aside>
        </div>

        <div className="mt-14">{backLink}</div>
      </div>
    </main>
  );
}
