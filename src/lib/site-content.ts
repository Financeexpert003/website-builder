import brandFilmImage from "@/assets/shootix-brandfilm.jpg";
import crewImage from "@/assets/shootix-crew.jpg";
import eventImage from "@/assets/shootix-event.jpg";
import heroImage from "@/assets/shootix-hero.jpg";

export { brandFilmImage, crewImage, eventImage, heroImage };

export const serviceEntries = [
  {
    number: "01",
    title: "Corporate & Business Video Production",
    description: "Clear, confident films that help people understand the work, people, and purpose behind a business.",
    details: ["Company profiles", "Brand promotions", "Product films", "Business advertisements"],
    image: crewImage,
    alt: "A film crew reviewing a shot on a modern office set",
  },
  {
    number: "02",
    title: "Exhibition & Event Coverage",
    description: "The energy of a room, the details that matter, and the moments people will want to revisit.",
    details: ["Exhibitions and trade shows", "Conferences and seminars", "Product launches", "Event highlight films"],
    image: eventImage,
    alt: "A camera operator recording a busy exhibition hall",
  },
  {
    number: "03",
    title: "Cinematic Video Production",
    description: "A considered visual language, shaped around the feeling and meaning of each story.",
    details: ["Cinematic shoots", "Creative storytelling", "Commercial films", "Cinematic brand films"],
    image: heroImage,
    alt: "A cinematographer working with a cinema camera on set",
  },
  {
    number: "04",
    title: "Web Series & Creative Film Production",
    description: "Distinctive ideas developed into visual stories with room to build, breathe, and connect.",
    details: ["Web series", "Creative films", "Episode production", "Production planning"],
    image: crewImage,
    alt: "A creative crew collaborating around a camera monitor",
  },
  {
    number: "05",
    title: "Professional Video Editing",
    description: "A thoughtful edit that brings image, pacing, sound, and color into one finished story.",
    details: ["Cinematic editing", "Colour grading", "Motion graphics", "Sound design"],
    image: brandFilmImage,
    alt: "A camera and lighting setup prepared for a commercial shoot",
  },
  {
    number: "06",
    title: "Social Media Reels & Promotional Content",
    description: "Short-form content made to feel immediate, memorable, and true to the brand behind it.",
    details: ["Social reels", "Campaign cutdowns", "Promotional edits", "Platform-ready versions"],
    image: eventImage,
    alt: "A videographer capturing a live business event",
  },
  {
    number: "07",
    title: "Brand Films & Commercial Production",
    description: "From the first frame to the final grade, a focused production for a brand with something to say.",
    details: ["Brand films", "Commercial production", "Product storytelling", "Campaign films"],
    image: brandFilmImage,
    alt: "A camera crew filming an unbranded product in a studio",
  },
] as const;

export const portfolioCategories = [
  "All Projects",
  "Corporate Videos",
  "Brand Promotions",
  "Exhibition & Events",
  "Cinematic Films",
  "Web Series",
  "Commercial Videos",
  "Social Media Content",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const portfolioItems = [
  {
    id: "work-01",
    title: "A team, in its element",
    category: "Corporate Videos",
    image: crewImage,
    alt: "A production crew shaping a company story on location",
    description: "A visual study in bringing the people and purpose behind a business into focus.",
  },
  {
    id: "work-02",
    title: "The object of attention",
    category: "Brand Promotions",
    image: brandFilmImage,
    alt: "A camera crew filming a product in a carefully lit studio",
    description: "A product-led frame shaped with considered light, texture, and movement.",
  },
  {
    id: "work-03",
    title: "Room for a moment",
    category: "Exhibition & Events",
    image: eventImage,
    alt: "A camera operator capturing a business exhibition",
    description: "A study of the conversations, scale, and atmosphere of a live event.",
  },
  {
    id: "work-04",
    title: "Behind the frame",
    category: "Cinematic Films",
    image: heroImage,
    alt: "A cinematographer and camera on a polished production set",
    description: "An intimate look at the craft and collaboration behind a cinematic image.",
  },
  {
    id: "work-05",
    title: "A story in chapters",
    category: "Web Series",
    image: crewImage,
    alt: "A creative team reviewing a scene together",
    description: "A visual study in building a consistent world across a longer story.",
  },
  {
    id: "work-06",
    title: "Light finds its subject",
    category: "Commercial Videos",
    image: brandFilmImage,
    alt: "A cinema camera trained on an unbranded product",
    description: "A commercial frame built around shape, finish, and a clear point of view.",
  },
  {
    id: "work-07",
    title: "The first few seconds",
    category: "Social Media Content",
    image: eventImage,
    alt: "A camera crew moving through a modern exhibition",
    description: "A short-form visual study designed to make a live moment feel immediate.",
  },
] as const;

export const galleryItems = [
  { title: "On the floor", label: "EVENT COVERAGE", image: eventImage, alt: "A camera operator filming an exhibition" },
  { title: "Finding the frame", label: "CINEMATOGRAPHY", image: heroImage, alt: "A cinematographer adjusting a cinema camera" },
  { title: "Shaping the light", label: "BRAND FILM", image: brandFilmImage, alt: "A product filming setup in a studio" },
  { title: "Around the monitor", label: "PRODUCTION", image: crewImage, alt: "Crew members reviewing a camera monitor" },
  { title: "A room in motion", label: "EXHIBITION", image: eventImage, alt: "A videographer recording a convention hall" },
  { title: "Every detail", label: "COMMERCIAL", image: brandFilmImage, alt: "Close view of a cinema camera on a product set" },
  { title: "Before the take", label: "BEHIND THE SCENES", image: crewImage, alt: "A director and crew preparing a shot" },
  { title: "On set", label: "FILMMAKING", image: heroImage, alt: "Camera and lighting on a cinematic set" },
] as const;

export const creatorRoles = [
  {
    number: "01",
    title: "Creative direction",
    focus: "A strong idea, with a clear point of view.",
    description: "The work starts with listening, shaping the brief, and finding the story worth telling.",
    imageClass: "creator-frame--direction",
  },
  {
    number: "02",
    title: "Cinematography",
    focus: "Light, movement, and a frame with intent.",
    description: "On set, every choice serves the feeling the final image needs to carry.",
    imageClass: "creator-frame--camera",
  },
  {
    number: "03",
    title: "Post-production",
    focus: "The cut that brings it all together.",
    description: "Editing, color, sound, and finishing give the story its final shape.",
    imageClass: "creator-frame--edit",
  },
] as const;

export const processSteps = ["Idea", "Planning", "Production", "Editing", "Final delivery"] as const;