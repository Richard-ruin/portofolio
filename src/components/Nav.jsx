import { Moon, Sun } from "lucide-react";
import { profile, languages } from "../content";

export default function Nav({ t, lang, onLangChange, isNight, onThemeToggle }) {
  const themeLabel = isNight ? t.html.themeToDay : t.html.themeToNight;

  return (
    <header className="nav-shell">
      <nav className="nav-pill" aria-label={t.html.navLabel}>
        <a
          href="#top"
          className="link-quiet shrink-0 text-sm font-semibold tracking-tight"
          aria-label={t.html.homeLabel}
        >
          <span
            className="inline-block size-2 rounded-full bg-glow"
            style={{ boxShadow: "0 0 10px 2px rgba(92,242,214,0.55)" }}
          />
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">{profile.shortName}</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-5 md:flex">
            <a href="#projects" className="text-[0.8125rem] font-medium text-mist/85 transition-colors hover:text-glow">
              {t.nav.projects}
            </a>
            <a href="#skills" className="text-[0.8125rem] font-medium text-mist/85 transition-colors hover:text-glow">
              {t.nav.skills}
            </a>
            <a href="#contact" className="text-[0.8125rem] font-medium text-mist/85 transition-colors hover:text-glow">
              {t.nav.contact}
            </a>
          </div>

          <button
            type="button"
            className="theme-toggle"
            aria-label={themeLabel}
            aria-pressed={isNight}
            title={themeLabel}
            onClick={onThemeToggle}
          >
            {isNight ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>

          <div className="lang-switch" role="group" aria-label={t.html.languageLabel}>
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={lang === item.code}
                onClick={() => onLangChange(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
