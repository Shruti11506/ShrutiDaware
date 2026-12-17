import Image from "next/image";
import { site } from "@/content/site";
import { filled } from "@/lib/todo";
import { AnimatedHeading } from "./motion/AnimatedHeading";
import { ScrollScene } from "./motion/ScrollScene";

export function AboutSection() {
  const education = filled(site.education);
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-paper">
      <div className="mx-auto max-w-[90rem] px-4 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="about-title" className="text-sm font-semibold">
              About me
            </h2>
            <ScrollScene mode="enter" className="mt-6 max-w-[22rem] sm:max-w-[24rem] lg:mt-8 lg:max-w-none lg:pr-6">
              <figure className="rise">
                <div className="clip-reveal relative overflow-hidden rounded-[2px] bg-paper-deep">
                  <Image
                    src="/about/shruti.jpg"
                    alt="Shruti Daware speaking at a podium during a technical event at MGM's College of Engineering"
                    width={1024}
                    height={950}
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 24rem, 90vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-t border-ink pt-2 text-xs text-graphite">
                  <span className="font-semibold text-ink">{site.name}</span>
                  <span>{site.role}</span>
                </figcaption>
              </figure>
            </ScrollScene>
          </div>

          <div className="lg:col-span-8">
            {/* The lead sentence builds word by word as you read down. */}
            <ScrollScene mode="enter">
              <AnimatedHeading
                as="p"
                text={site.about.lead}
                className="semiwide text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance"
              />
            </ScrollScene>

            <ScrollScene mode="enter" className="mt-12 grid gap-10 md:grid-cols-[1fr_16rem] md:gap-14">
              <div className="rise max-w-[62ch] space-y-5 text-lg leading-relaxed text-graphite text-pretty">
                {site.about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {education && (
                <dl className="rise self-start border-t-2 border-ink pt-4 text-sm">
                  <dt className="text-graphite">Studying</dt>
                  <dd className="mt-1 font-semibold leading-snug">{education}</dd>
                  <dt className="mt-5 text-graphite">Looking for</dt>
                  <dd className="mt-1 font-semibold leading-snug">Internships in AI/ML and software development</dd>
                </dl>
              )}
            </ScrollScene>
          </div>
        </div>
      </div>
    </section>
  );
}
