import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/section-heading";
import { ShootGallery } from "@/components/project-gallery";
import { SiteFrame } from "@/components/site-shell";
import { pageMetadata } from "@/lib/seo";
import { galleryItems } from "@/lib/site-content";

export const Route = createFileRoute("/shoot-gallery")({
  component: ShootGalleryPage,
  head: () => pageMetadata(
    "Shoot Gallery — SHOOTIX",
    "A behind-the-scenes look at the camera work, production setups, event spaces, and creative collaboration behind a visual story.",
  ),
});

function ShootGalleryPage() {
  return (
    <SiteFrame>
      <PageIntro
        number="04"
        eyebrow="Shoot gallery"
        title="The frame is only part of the story."
        description="A look into the crews, spaces, and small details that shape a production from behind the camera."
      />
      <section className="container section-pad">
        <ShootGallery items={galleryItems} />
      </section>
    </SiteFrame>
  );
}