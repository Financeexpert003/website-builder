import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { serviceEntries } from "@/lib/site-content";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => pageMetadata(
    "Video Production Services — SHOOTIX",
    "Explore SHOOTIX services for corporate video, exhibitions and events, cinematic production, web series, editing, social reels, and brand films.",
  ),
});

function ServicesPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="02"
        eyebrow="What we do"
        title="One production partner. Every kind of story."
        description="From the first conversation to the finished cut, SHOOTIX brings the right production craft to the story in front of us."
      />
      <section className="container section-pad">
        <div className="service-page-list">
          {serviceEntries.map((service) => (
            <article className="service-page-row" key={service.number}>
              <span className="service-page-number">{service.number}</span>
              <div>
                <h2>{service.title}</h2>
                <div className="service-page-details">
                  {service.details.map((detail) => <span key={detail}>{detail}</span>)}
                </div>
              </div>
              <div>
                <p>{service.description}</p>
                <img className="service-page-image" src={service.image} alt={service.alt} width={1440} height={1088} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <div className="container final-cta-inner">
          <div>
            <div className="eyebrow">Have a brief in mind?</div>
            <h2>Let&apos;s choose the right format for your story.</h2>
          </div>
          <Button asChild size="lg"><Link to="/contact">Enquire about a project <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </SiteFrame>
  );
}