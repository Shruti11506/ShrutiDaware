import { AboutSection } from "@/components/AboutSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { HeroDeck } from "@/components/hero/HeroDeck";
import { SatQueryIntro } from "@/components/satquery/SatQueryIntro";
import { SatQueryStory } from "@/components/satquery/SatQueryStory";
import { SkillsSection } from "@/components/SkillsSection";
import { PinnedProjectSequence } from "@/components/work/PinnedProjectSequence";

export default function HomePage() {
  return (
    <>
      {/* Who I am, first */}
      <HeroDeck />
      {/* SatQuery AI: the first featured project (intro, then stages B to E) */}
      <SatQueryIntro />
      <SatQueryStory />
      {/* Stage F: the rest of the portfolio */}
      <PinnedProjectSequence title="Work" tone="paper" />
      <SkillsSection />
      <ExperienceTimeline />
      <AboutSection />
    </>
  );
}
