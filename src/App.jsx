import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import DepthMeter from "./components/DepthMeter";
import ProjectDetail from "./components/ProjectDetail";
import SeaSurface from "./scenes/SeaSurface";
import { profile, projects, ui } from "./content";

const LANG_KEY = "rp-lang";
const THEME_KEY = "rp-theme";

function readLang() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    return stored === "en" || stored === "id" ? stored : "id";
  } catch {
    return "id";
  }
}

function readTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === "night" || stored === "day" ? stored : "day";
  } catch {
    return "day";
  }
}

function parseRoute() {
  const match = window.location.hash.match(/^#\/p\/([\w-]+)$/);
  return match ? { name: "project", slug: match[1] } : { name: "home" };
}

export default function App() {
  const [lang, setLang] = useState(readLang);
  const [theme, setTheme] = useState(readTheme);
  const [route, setRoute] = useState(parseRoute);
  const t = ui[lang];
  const isNight = theme === "night";

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* localStorage bisa diblokir: bahasa tetap jalan tanpa disimpan */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* localStorage bisa diblokir: tema tetap jalan tanpa disimpan */
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "night" ? "day" : "night"));
  };

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute());
      const { hash } = window.location;
      if (hash && !hash.startsWith("#/p/")) {
        const id = hash.slice(1);
        // Tunggu satu commit React dulu: saat hash berubah dari halaman detail,
        // section tujuan baru ada setelah halaman utama dirender.
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ block: "start" });
        }, 120);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (route.name === "project") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    const current = projects.find((project) => project.slug === route.slug);
    document.title =
      route.name === "project" && current
        ? `${current.name} — ${profile.name}`
        : `${profile.name} | ${profile.role[lang]}`;
  }, [route, lang]);

  const project =
    route.name === "project"
      ? projects.find((item) => item.slug === route.slug)
      : null;

  const skipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (main) {
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: "start" });
    }
  };

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToContent}>
        {t.html.skip}
      </a>

      <Nav
        t={t}
        lang={lang}
        onLangChange={setLang}
        isNight={isNight}
        onThemeToggle={toggleTheme}
      />

      {route.name === "project" ? (
        <ProjectDetail project={project} t={t} lang={lang} />
      ) : (
        <main id="main" tabIndex={-1}>
          <Hero t={t} lang={lang} isNight={isNight} />
          <div className="depth-step depth-step-hero-about" aria-hidden="true">
            <SeaSurface isNight={isNight} />
          </div>
          <About t={t} lang={lang} isNight={isNight} />
          <div className="depth-step depth-step-about-projects" aria-hidden="true" />
          <Projects t={t} lang={lang} />
          <div className="depth-step depth-step-projects-skills" aria-hidden="true" />
          <Skills t={t} lang={lang} />
          <div className="depth-step depth-step-skills-contact" aria-hidden="true" />
          <Contact t={t} lang={lang} />
        </main>
      )}

      <DepthMeter t={t} startDepth={route.name === "project" ? 430 : 0} />
    </>
  );
}
