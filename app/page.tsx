import { EditorialHero } from "@/components/sections/EditorialHero";
import { Masthead } from "@/components/sections/Masthead";
import { ContentShowcase } from "@/components/sections/ContentShowcase";
import { ContentTypesSpread } from "@/components/sections/ContentTypesSpread";
import { TestimonialsFeature } from "@/components/sections/TestimonialsFeature";
import { ChapterTimeline } from "@/components/sections/ChapterTimeline";
import { BackCover } from "@/components/sections/BackCover";
import { MagazineFooter } from "@/components/sections/MagazineFooter";
import { MagazineNav } from "@/components/ui/MagazineNav";

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed magazine page navigation */}
      <MagazineNav />

      {/* Section 1: The Opening Spread (Hero) */}
      <EditorialHero />

      {/* Section 2: The Masthead (Who We Are) */}
      <Masthead />

      {/* Section 3: The Portfolio Gallery (Work Showcase) */}
      <ContentShowcase />

      {/* Section 4: The Content Types Spread (Services) */}
      <ContentTypesSpread />

      {/* Section 5: The Testimonials Feature (Social Proof) */}
      <TestimonialsFeature />

      {/* Section 6: The Process Timeline (How We Work) */}
      <ChapterTimeline />

      {/* Section 7: The Back Cover (CTA + Footer) */}
      <BackCover />

      {/* Magazine Masthead Footer */}
      <MagazineFooter />
    </main>
  );
}
