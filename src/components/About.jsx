import { Briefcase, GraduationCap } from "lucide-react";
import Sunlight from "../scenes/Sunlight";
import Reveal from "./Reveal";
import { education, experience, profile } from "../content";
import { pick } from "../lib/text";
import profilePhoto from "../image/IMG_5933.JPG";

export default function About({ t, lang, isNight }) {
  return (
    <section id="about" className="zone-about section py-20 md:py-28">
      <Sunlight isNight={isNight} />

      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <p className="kicker">{t.about.kicker}</p>
            <h2 className="section-title">{t.about.title}</h2>

            <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="panel-light w-40 shrink-0 overflow-hidden p-1.5 shadow-sm sm:w-44">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[1.125rem] object-cover object-top"
                />
              </div>

              <p className="max-w-xl text-pretty text-[1.0625rem] leading-[1.75] text-ink/80">
                {t.about.body}
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={90}>
              <div className="panel-light p-6">
                <div className="flex items-center gap-2.5">
                  <Briefcase size={16} aria-hidden="true" className="text-ink/80" />
                  <h3 className="label-mono text-ink/80">{t.about.experienceTitle}</h3>
                </div>

                {experience.map((item) => (
                  <div key={item.company} className="mt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="text-lg font-semibold leading-tight text-ink">
                        {item.company}
                      </p>
                      <p className="font-mono text-[0.6875rem] text-ink/80">
                        {pick(item.period, lang)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink/80">
                      {pick(item.role, lang)}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.points.map((point) => (
                        <li key={pick(point, lang)} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-ink/40" />
                          {pick(point, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="panel-light p-6">
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={16} aria-hidden="true" className="text-ink/80" />
                  <h3 className="label-mono text-ink/80">{t.about.educationTitle}</h3>
                </div>

                <ul className="mt-4 space-y-3">
                  {education.map((item) => (
                    <li key={pick(item.school, lang)} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <div>
                        <p className="text-sm font-semibold leading-snug text-ink">
                          {pick(item.school, lang)}
                        </p>
                        {pick(item.program, lang) ? (
                          <p className="text-[0.8125rem] text-ink/75">
                            {pick(item.program, lang)}
                          </p>
                        ) : null}
                      </div>
                      <p className="font-mono text-[0.6875rem] text-ink/80">
                        {pick(item.period, lang)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
