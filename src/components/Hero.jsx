import { Download, ArrowRight } from "lucide-react";
import Beach from "../scenes/Beach";
import { profile } from "../content";

export default function Hero({ t, lang, isNight }) {
  return (
    <section
      id="top"
      className="zone-hero section flex min-h-[max(100svh,46rem)] flex-col justify-center pb-64 pt-32 sm:pb-40 lg:min-h-[max(100svh,50rem)] lg:pb-24"
    >
      <Beach isNight={isNight} />

      <div className="shell">
        <div className="lg:max-w-[54%]">
          <p className="kicker">{t.hero.eyebrow}</p>

          <h1 className="hero-title mt-5 max-w-[15ch] text-balance text-[clamp(2.6rem,8.2vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-ink">
            {profile.name}
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <span className="hero-role-badge inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[0.8125rem] font-semibold text-foam">
              <span className="size-1.5 rounded-full bg-glow" />
              {profile.role[lang]}
            </span>
            <span className="chip chip-light">{t.hero.availability}</span>
          </div>

          <p className="hero-tagline mt-6 max-w-[34rem] text-pretty text-[clamp(1rem,1.6vw,1.2rem)] leading-relaxed text-ink/80">
            {t.hero.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="btn btn-ink" href="#projects">
              {t.hero.ctaProjects}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-outline" href={profile.cvFile} download>
              <Download size={17} aria-hidden="true" />
              {t.hero.ctaCv}
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
