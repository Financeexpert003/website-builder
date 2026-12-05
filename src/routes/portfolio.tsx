import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { ProjectGallery } from "@/components/project-gallery";
import { pageMetadata } from "@/lib/seo";
import { portfolioItems } from "@/lib/site-content";

export const Route = createFileRoute("/portfolio")({
  component: PortfolioPage,
  head: () => pageMetadata(
    "Creative Portfolio — SHOOTIX",
    "Browse visual studies across corporate films, brand promotions, event coverage, cinematic production, commercials, web series, and social content.",
  ),
});

function PortfolioPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="03"
        eyebrow="Portfolio"
        title="Our work speaks before we do."
        description="A visual range across business stories, live moments, cinematic frames, and short-form ideas."
      />
      <section className="container section-pad">
        <ProjectGallery items={portfolioItems} showFilters />
      </section>
    </SiteFrame>
  );
}