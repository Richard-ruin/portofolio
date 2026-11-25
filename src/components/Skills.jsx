import Midnight from "../scenes/Midnight";
import Reveal from "./Reveal";
import GithubActivity from "./GithubActivity";
import { learningSkills, skillGroups } from "../content";
import { pick } from "../lib/text";

export default function Skills({ t, lang }) {
  return (
    <section id="skills" className="zone-skills section py-20 md:py-28">
      <Midnight />

      <div className="shell">
        <Reveal>
          <p className="kicker">{t.skills.kicker}</p>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="lede">{t.skills.intro}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 60} className="h-full">
              <div className="panel h-full p-5">
                <h3 className="label-mono">{pick(group.title, lang)}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="rounded-3xl border border-dashed border-glow/30 bg-glow/[0.04] p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="label-mono text-glow/85">{pick(learningSkills.title, lang)}</h3>
              <p className="text-[0.75rem] text-mist/60">{t.skills.learningNote}</p>
            </div>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {learningSkills.items.map((item) => (
                <li
                  key={pick(item, lang)}
                  className="inline-flex items-center gap-2 rounded-full border border-glow/25 bg-abyss/40 px-3 py-1.5 text-[0.8125rem] text-mist/85"
                >
                  <span className="size-1.5 rounded-full bg-glow/80" />
                  {pick(item, lang)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <GithubActivity t={t} lang={lang} />
      </div>
    </section>
  );
}
