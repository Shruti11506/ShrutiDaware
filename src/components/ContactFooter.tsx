import { site } from "@/content/site";
import { filled } from "@/lib/todo";
import { Icon } from "./Icon";
import { AnimatedHeading } from "./motion/AnimatedHeading";
import { ScrollScene } from "./motion/ScrollScene";
import { socialHref } from "./SocialLinks";

export function ContactFooter() {
  const linkedin = socialHref("linkedin");
  const github = socialHref("github");
  const mail = socialHref("email");
  const email = filled(site.socials.email);
  const resume = filled(site.resumeUrl);
  const year = new Date().getFullYear();

  return (
    <ScrollScene
      as="footer"
      mode="enter"
      id="contact"
      aria-labelledby="contact-title"
      className="on-ink relative isolate overflow-hidden text-paper"
    >
      <div aria-hidden="true" className="clip-reveal absolute inset-0 -z-10 bg-ink" />
      <div className="relative mx-auto max-w-[90rem] px-4 pt-24 sm:px-8 lg:px-12 lg:pt-36">
        <AnimatedHeading
          id="contact-title"
          text={site.contact.heading}
          className="wide max-w-[14ch] text-[clamp(2.75rem,7.5vw,8rem)] leading-[0.88] font-black tracking-[-0.045em]"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <p className="rise max-w-[46ch] text-lg leading-relaxed text-mist text-pretty lg:col-span-5">
            {site.contact.body}
          </p>

          <ul className="rise flex flex-col gap-3 lg:col-span-6 lg:col-start-7">
            {linkedin && (
              <li>
                <ContactLink href={linkedin} label="Message me on LinkedIn" icon="linkedin" primary external />
              </li>
            )}
            {mail && email && (
              <li>
                <ContactLink href={mail} label={email} icon="mail" />
              </li>
            )}
            {github && (
              <li>
                <ContactLink href={github} label="See my code on GitHub" icon="github" external />
              </li>
            )}
            {resume && (
              <li>
                <ContactLink href={resume} label="Download my résumé" icon="file" external />
              </li>
            )}
          </ul>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ink-soft py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.fullName}
          </span>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-accent-soft">
            Back to top
            <Icon name="arrow-up-right" size={14} className="-rotate-45" />
          </a>
        </div>
      </div>

      {/* Oversized wordmark that rises as the page ends. Decorative. */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <p
          className="px wide -mb-[0.18em] text-center text-[21vw] leading-[0.8] font-black tracking-[-0.06em] whitespace-nowrap text-ink-soft"
          style={{ ["--px-y" as string]: "-90px", ["--px-rest" as string]: "1" }}
        >
          {site.name.split(" ")[0]}
        </p>
      </div>
    </ScrollScene>
  );
}

function ContactLink({
  href,
  label,
  icon,
  primary = false,
  external = false,
}: {
  href: string;
  label: string;
  icon: "linkedin" | "github" | "mail" | "file";
  primary?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group flex items-center justify-between gap-4 px-6 py-5 transition-colors ${
        primary
          ? "bg-accent-soft text-ink hover:bg-card"
          : "border border-ink-soft text-paper hover:border-accent-soft hover:text-accent-soft"
      }`}
    >
      <span className="flex items-center gap-4">
        <Icon name={icon} size={22} className="shrink-0" />
        <span className="semiwide text-lg font-bold tracking-tight sm:text-xl">{label}</span>
      </span>
      <Icon
        name="arrow-up-right"
        size={20}
        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
