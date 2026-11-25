import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Reveal from "./Reveal";
import { githubRepos, profile, shownProjectRepos } from "../content";

const CACHE_KEY = "rp-github-repos-v1";
const CACHE_TTL = 30 * 60 * 1000;
const MAX_REPOS = 6;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    if (Date.now() - parsed.at > CACHE_TTL) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* penyimpanan penuh atau mode privat: abaikan */
  }
}

function selectRepos(payload) {
  const excluded = new Set(
    [...shownProjectRepos, profile.githubUser].map((name) => name.toLowerCase()),
  );

  let list = payload.filter(
    (repo) => repo && !repo.fork && !excluded.has(String(repo.name).toLowerCase()),
  );

  if (githubRepos.length > 0) {
    const byName = new Map(list.map((repo) => [repo.name.toLowerCase(), repo]));
    list = githubRepos
      .map((name) => byName.get(String(name).toLowerCase()))
      .filter(Boolean);
  }

  return list
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, MAX_REPOS)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      pushed_at: repo.pushed_at,
      stars: repo.stargazers_count ?? 0,
    }));
}

export default function GithubActivity({ t, lang }) {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return cached
      ? { status: "ready", repos: cached }
      : { status: "loading", repos: [] };
  });
  useEffect(() => {
    if (state.status !== "loading") return;
    let active = true;

    (async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`,
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: AbortSignal.timeout(9000),
          },
        );
        if (!response.ok) throw new Error(`GitHub API ${response.status}`);
        const payload = await response.json();
        if (!Array.isArray(payload)) throw new Error("Format tidak dikenal");

        const repos = selectRepos(payload);
        if (!active) return;
        writeCache(repos);
        setState({ status: "ready", repos });
      } catch {
        if (active) setState({ status: "error", repos: [] });
      }
    })();

    return () => {
      active = false;
    };
  }, [state.status]);

  const locale = lang === "id" ? "id-ID" : "en-US";
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Reveal className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <FaGithub size={16} aria-hidden="true" className="text-mist/70" />
            <h3 className="text-xl font-semibold tracking-[-0.01em]">{t.github.title}</h3>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist/60">
            {t.github.intro}
          </p>
        </div>

        <a
          className="link-quiet text-sm text-glow"
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          {t.github.openProfile}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      {state.status === "loading" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="panel h-36 animate-pulse p-5" aria-hidden="true">
              <div className="h-3 w-2/3 rounded bg-mist/10" />
              <div className="mt-3 h-2.5 w-full rounded bg-mist/10" />
              <div className="mt-2 h-2.5 w-4/5 rounded bg-mist/10" />
            </div>
          ))}
          <p className="sr-only">{t.github.loading}</p>
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="panel mt-6 flex flex-col items-start gap-3 p-6">
          <p className="text-sm font-semibold text-mist/85">{t.github.error}</p>
          <p className="text-sm text-mist/60">{t.github.errorHint}</p>
          <a
            className="btn btn-ghost-light mt-1"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            <FaGithub aria-hidden="true" />
            {t.github.openProfile}
          </a>
        </div>
      ) : null}

      {state.status === "ready" && state.repos.length === 0 ? (
        <div className="panel mt-6 p-6 text-sm text-mist/65">{t.github.empty}</div>
      ) : null}

      {state.status === "ready" && state.repos.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.repos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer noopener"
                className="panel group flex h-full flex-col p-5 transition-colors hover:border-glow/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="min-w-0 break-words font-mono text-sm font-medium text-mist transition-colors group-hover:text-glow">
                    {repo.name}
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-mist/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>

                <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-relaxed text-mist/60">
                  {repo.description || t.github.noDescription}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 font-mono text-[0.6875rem] text-mist/60">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-shallow" />
                      {repo.language}
                    </span>
                  ) : null}
                  {repo.stars > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} aria-hidden="true" />
                      {repo.stars}
                    </span>
                  ) : null}
                  {repo.pushed_at ? (
                    <span>
                      {t.github.updated} {dateFormatter.format(new Date(repo.pushed_at))}
                    </span>
                  ) : null}
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </Reveal>
  );
}
