import { ArrowUpRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Seafloor from "../scenes/Seafloor";
import Reveal from "./Reveal";
import { profile } from "../content";

function ContactCard({ icon: Icon, label, value, href, external, download }) {
  return (
    <a
      className="panel group flex items-center gap-4 p-5 transition-colors hover:border-glow/40"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...(download ? { download: true } : {})}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-glow/25 bg-glow/10 text-glow">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="label-mono block">{label}</span>
        <span className="mt-0.5 block break-words text-sm text-mist/90 transition-colors group-hover:text-mist">
          {value}
        </span>
      </span>
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="ml-auto shrink-0 text-mist/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

export default function Contact({ t }) {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="zone-contact section py-24 md:py-32">
      <Seafloor />

      <div className="shell">
        <Reveal>
          <p className="kicker">{t.contact.kicker}</p>
          <h2 className="section-title max-w-[22ch]">{t.contact.title}</h2>
          <p className="lede">{t.contact.body}</p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <Reveal delay={60}>
            <ContactCard
              icon={Mail}
              label={t.contact.emailLabel}
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
          </Reveal>
          <Reveal delay={120}>
            <ContactCard
              icon={FaGithub}
              label={t.contact.githubLabel}
              value={profile.githubUser}
              href={profile.github}
              external
            />
          </Reveal>
          <Reveal delay={180}>
            <ContactCard
              icon={FaLinkedin}
              label={t.contact.linkedinLabel}
              value={profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
              href={profile.linkedin}
              external
            />
          </Reveal>
          <Reveal delay={240}>
            <ContactCard
              icon={Download}
              label={t.contact.resumeLabel}
              value={t.contact.resumeAction}
              href={profile.cvFile}
              download
            />
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-col gap-2 border-t border-mist/10 pt-6 text-[0.8125rem] text-mist/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <p>{t.footer.built}</p>
        </footer>
      </div>
    </section>
  );
}
