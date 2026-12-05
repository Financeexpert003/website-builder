import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/contact-form";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => pageMetadata(
    "Contact SHOOTIX — Start Your Project",
    "Tell SHOOTIX about your next corporate film, event, brand story, commercial, web series, or social video project.",
  ),
});

function ContactPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="06"
        eyebrow="Contact us"
        title="Let’s make your next project unforgettable."
        description="Share the first details of your idea and the SHOOTIX team will have the context to start the conversation."
      />
      <section className="container contact-layout">
        <aside className="contact-aside">
          <div className="eyebrow">A good story starts somewhere</div>
          <h2>Tell us what you&apos;re making.</h2>
          <p>Whether the brief is clear or still taking shape, start with what you know. We&apos;ll take it from there.</p>
          <span className="contact-aside-rule" aria-hidden="true" />
        </aside>
        <div>
          <SectionHeading eyebrow="Project enquiry" title="Let’s talk about the details." />
          <ContactForm />
        </div>
      </section>
    </SiteFrame>
  );
}