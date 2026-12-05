import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { crewImage, processSteps } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => pageMetadata(
    "Who We Are — SHOOTIX",
    "Meet SHOOTIX, a creative video production studio turning ideas into considered visual stories through planning, filming, editing, and delivery.",
  ),
});

function AboutPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="01"
        eyebrow="Who we are"
        title="We are SHOOTIX. We turn visions into visual stories."
        description="A creative production studio built around one idea: every frame should have a reason to exist."
      />
      <section className="container section-pad about-feature">
        <img className="about-feature-image" src={crewImage} alt="A creative production crew working together around a cinema camera" width={1440} height={1088} />
        <div className="about-feature-copy">
          <div className="eyebrow-row"><span className="section-number">01</span><span className="eyebrow">The SHOOTIX point of view</span></div>
          <h2>Make it mean something.</h2>
          <p>We bring people, craft, and visual thinking together to create work that feels clear, considered, and alive.</p>
          <p>From business stories and event films to cinematic production and social content, the approach stays the same: understand the purpose, find the human story, and carry it through every frame.</p>
          <p className="manifesto-line">Your vision. Our camera. One powerful story.</p>
          <Button asChild variant="outline">
            <a href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>
      <section className="process-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="How a story takes shape"
            number="02"
            title="From the first idea to the final delivery."
            description="A thoughtful process gives the story room to become what it needs to be."
          />
          <ol className="process-list">
            {processSteps.map((step, index) => (
              <li className="process-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="container final-cta section-pad">
        <div className="final-cta-inner">
          <div>
            <div className="eyebrow">The next story could be yours</div>
            <h2>Let&apos;s build the frame around your idea.</h2>
          </div>
          <Button asChild size="lg"><a href="/contact">Talk to SHOOTIX <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </section>
    </SiteFrame>
  );
}