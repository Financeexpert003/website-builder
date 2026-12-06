import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Clapperboard, Film, ScanEye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProjectGallery } from "@/components/project-gallery";
import { SectionHeading } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { brandFilmImage, heroImage, portfolioItems, serviceEntries } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => pageMetadata(
    "SHOOTIX — Video Production & Cinematic Storytelling",
    "SHOOTIX creates brand films, event coverage, cinematic productions, and social-first video built around stories worth watching.",
  ),
});

function Index() {
  const capabilities = [
    "Corporate films",
    "Event coverage",
    "Cinematic stories",
    "Video editing",
    "Brand campaigns",
    "Social reels",
  ];

  const strengths = [
    "Professional production quality",
    "Story-first creative direction",
    "An experienced production team",
    "Premium editing and finishing",
    "Brand-focused visual language",
    "End-to-end video solutions",
  ];

  return (
    <SiteFrame>
      <section className="home-hero">
        <img
          className="hero-image"
          src={heroImage}
          alt=""
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="container hero-content">
          <div className="hero-kicker"><span className="recording-dot" /> A creative production studio</div>
          <h1 className="hero-title">
            <span className="hero-title-line">We don&apos;t just</span>
            <span className="hero-title-line">shoot videos.</span>
            <span className="hero-title-line hero-title-accent">We create experiences.</span>
          </h1>
          <p className="hero-copy">
            From powerful brand films to cinematic storytelling, SHOOTIX turns ideas into moving images that hold attention and build brands.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to="/portfolio">Explore our work <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="secondary-cta">
              <Link to="/contact">Start a project <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
        <div className="container hero-bottom">
          <a className="hero-scroll" href="#intro"><ArrowDown aria-hidden="true" /> Scroll to explore</a>
          <span className="hero-index">SHOOTIX · CREATE. EDIT. GROW.</span>
        </div>
        <span className="hero-vertical" aria-hidden="true">Story in every frame</span>
      </section>

      <div className="service-ticker" aria-label="SHOOTIX production services">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span className="ticker-item" key={copy}>
              {capabilities.map((capability) => <span key={`${copy}-${capability}`}>{capability}<b className="ticker-x">X</b></span>)}
            </span>
          ))}
        </div>
      </div>

      <section id="intro" className="container section-pad intro-section">
        <div className="intro-image-wrap">
          <img className="intro-image" src={brandFilmImage} alt="A commercial film shoot with cinema camera and practical lighting" width={1440} height={1088} loading="lazy" />
          <div className="image-caption"><span>Frame with intent</span><span>SHOOTIX / 01</span></div>
        </div>
        <div className="intro-copy">
          <div className="eyebrow-row"><span className="section-number">01</span><span className="eyebrow">Your vision. Our camera.</span></div>
          <h2>Your vision.<br />Our camera.<br /><span className="hero-title-accent">One powerful story.</span></h2>
          <p>
            SHOOTIX brings creative thinking and production craft together. From the first conversation to the final edit, every choice serves the story and the people it is made for.
          </p>
          <Link className="text-link" to="/about">Get to know SHOOTIX <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            number="02"
            title="A full production, from first thought to final frame."
            description="One creative partner for the moving image your brand, event, or story needs."
          >
            <Button asChild variant="outline">
              <Link to="/services">Explore all services <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </SectionHeading>
          <div className="service-grid">
            {serviceEntries.slice(0, 4).map((service, index) => {
              const ServiceIcon = [Camera, ScanEye, Clapperboard, Film][index] ?? Camera;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top"><span>{service.number}</span><ServiceIcon aria-hidden="true" /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section-pad work-section">
        <SectionHeading
          eyebrow="Featured frames"
          number="03"
          title="Our work speaks before we do."
          description="A visual introduction to the stories and formats SHOOTIX brings to life."
        >
          <Button asChild variant="outline">
            <Link to="/portfolio">View the portfolio <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
        </SectionHeading>
        <ProjectGallery items={portfolioItems.slice(0, 3)} />
      </section>

      <section className="strength-section section-pad">
        <div className="container strength-layout">
          <div>
            <div className="eyebrow-row"><span className="section-number">04</span><span className="eyebrow">Why SHOOTIX</span></div>
            <h2>Creativity meets cinematic precision.</h2>
            <p className="section-description">Good production is more than what the camera sees. It is a shared point of view, carried through every step.</p>
          </div>
          <div className="strength-list">
            {strengths.map((strength, index) => (
              <div className="strength-item" key={strength}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{strength}</strong>
                <ArrowUpRight aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-pad">
        <SectionHeading
          eyebrow="The craft, together"
          number="05"
          title="Trusted by brands. Inspired by stories."
          description="From a single social cut to a full-scale production, each format begins with a clear point of view."
        />
        <div className="service-ticker">
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span className="ticker-item" key={copy}>
                {["Corporate films", "Exhibition coverage", "Brand storytelling", "Cinematic production", "Social-first content"].map((item) => <span key={`${copy}-${item}`}>{item}<b className="ticker-x">X</b></span>)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <div>
            <div className="eyebrow-row"><span className="section-number">06</span><span className="eyebrow">Your next frame starts here</span></div>
            <h2>Have a story to tell?<br />Let&apos;s make it unforgettable.</h2>
            <p className="final-cta-copy">Bring the brief, the big idea, or just the first question. We&apos;ll shape the next steps together.</p>
          </div>
          <div className="final-cta-actions">
            <Button asChild size="lg">
              <Link to="/contact">Start your project <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
