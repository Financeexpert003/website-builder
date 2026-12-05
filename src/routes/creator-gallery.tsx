import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { creatorRoles, crewImage } from "@/lib/site-content";

export const Route = createFileRoute("/creator-gallery")({
  component: CreatorGalleryPage,
  head: () => pageMetadata(
    "Creator Gallery — SHOOTIX",
    "Explore the creative disciplines behind a SHOOTIX production, from direction and cinematography to editing and finishing.",
  ),
});

function CreatorGalleryPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="05"
        eyebrow="Creator gallery"
        title="The creative minds behind the frame."
        description="Different crafts, one shared point of view: create work that feels intentional, human, and worth watching."
      />
      <section className="container section-pad">
        <SectionHeading
          eyebrow="The work behind the work"
          title="A production is a team effort."
          description="Direction, camera, and post-production each bring a different kind of focus to the final frame."
        />
        <div className="creator-grid">
          {creatorRoles.map((role) => (
            <article className="creator-card" key={role.number}>
              <div className={`creator-frame ${role.imageClass}`}>
                <img src={crewImage} alt="SHOOTIX production crew collaborating on a camera setup" width={1440} height={1088} loading="lazy" />
                <span className="creator-number">{role.number}</span>
              </div>
              <div className="creator-info">
                <span className="eyebrow">Creative discipline</span>
                <h2>{role.title}</h2>
                <p className="creator-focus">{role.focus}</p>
                <p>{role.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <div className="container final-cta-inner">
          <div>
            <div className="eyebrow">Bring your point of view</div>
            <h2>Let&apos;s make the next story together.</h2>
          </div>
          <Button asChild size="lg"><Link to="/contact">Start a project <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </SiteFrame>
  );
}