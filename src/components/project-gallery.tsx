import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { portfolioCategories, type PortfolioCategory } from "@/lib/site-content";
import type { portfolioItems } from "@/lib/site-content";

type Project = (typeof portfolioItems)[number];

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      {project && (
        <DialogContent className="project-dialog max-w-5xl w-[calc(100vw-2rem)] overflow-hidden border-border bg-card p-0">
          <img
            className="project-dialog-image"
            src={project.image}
            alt={project.alt}
            width={1440}
            height={1088}
          />
          <div className="project-dialog-copy">
            <DialogHeader>
              <span className="eyebrow">{project.category} · VISUAL STUDY</span>
              <DialogTitle className="project-dialog-title">{project.title}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
            </DialogHeader>
            <Button asChild className="mt-5">
              <Link to="/contact">
                Make a film together <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}

export function ProjectGallery({
  items,
  showFilters = false,
}: {
  items: readonly Project[];
  showFilters?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const visibleItems = showFilters && activeCategory !== "All Projects"
    ? items.filter((item) => item.category === activeCategory)
    : items;

  return (
    <>
      {showFilters && (
        <div className="portfolio-filter-wrap">
          <div className="portfolio-filters" role="group" aria-label="Filter projects by category">
            {portfolioCategories.map((category) => (
              <Button
                key={category}
                type="button"
                variant={activeCategory === category ? "default" : "ghost"}
                size="sm"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      )}
      <div className="project-grid" aria-live="polite">
        {visibleItems.map((project, index) => (
          <article className={`project-card${index === 0 ? " project-card--wide" : ""}`} key={project.id}>
            <div className="project-image-wrap">
              <img
                className="project-image"
                src={project.image}
                alt={project.alt}
                width={1440}
                height={1088}
                loading="lazy"
              />
              <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="project-play"
                aria-label={`View ${project.title}`}
                onClick={() => setSelectedProject(project)}
              >
                <Play aria-hidden="true" fill="currentColor" />
              </Button>
            </div>
            <div className="project-caption">
              <div>
                <span className="project-category">{project.category} · VISUAL STUDY</span>
                <h3>{project.title}</h3>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Open ${project.title}`}
                onClick={() => setSelectedProject(project)}
              >
                <ArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export function ShootGallery({
  items,
}: {
  items: readonly { title: string; label: string; image: string; alt: string }[];
}) {
  const [selected, setSelected] = useState<(typeof items)[number] | null>(null);

  return (
    <>
      <div className="shoot-gallery-grid">
        {items.map((item, index) => (
          <article className={`shoot-gallery-item shoot-gallery-item--${(index % 4) + 1}`} key={`${item.title}-${index}`}>
            <Button
              type="button"
              variant="ghost"
              className="gallery-trigger"
              aria-label={`Open image: ${item.title}`}
              onClick={() => setSelected(item)}
            >
              <img src={item.image} alt={item.alt} width={1440} height={1088} loading="lazy" />
              <span className="gallery-item-caption">
                <span>{item.label}</span>
                <strong>{item.title}</strong>
              </span>
              <span className="gallery-corner-mark" aria-hidden="true">X</span>
            </Button>
          </article>
        ))}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="gallery-dialog max-w-6xl w-[calc(100vw-2rem)] overflow-hidden border-border bg-card p-0">
            <img className="gallery-dialog-image" src={selected.image} alt={selected.alt} width={1440} height={1088} />
            <DialogHeader className="gallery-dialog-caption">
              <span className="eyebrow">{selected.label}</span>
              <DialogTitle>{selected.title}</DialogTitle>
              <DialogDescription>SHOOTIX · CREATE. EDIT. GROW.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}