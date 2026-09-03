export interface HeroImageItem {
  src: string;
  alt: string;
}

export const heroImageSets = {
  home: [
    {
      src: "/images/home/home_hero_runway.jpg",
      alt: "Airliner lined up on an airport runway",
    },
    {
      src: "/images/generated-heroes/home-aviation-hero.png",
      alt: "Commercial aircraft taxiing across an airport apron at sunrise",
    },
  ],
  "scheduled-operators": [
    {
      src: "/images/scheduled/scheduled_hero_airliner.jpg",
      alt: "Commercial airliner operating at a major airport",
    },
    {
      src: "/images/generated-heroes/scheduled-operations-hero.png",
      alt: "Scheduled aircraft and ground teams operating at an airport terminal",
    },
  ],
  nsop: [
    {
      src: "/images/nsop/nsop_hero_private_jet.jpg",
      alt: "Private business jet parked on an airport apron",
    },
    {
      src: "/images/generated-heroes/nsop-hero.png",
      alt: "Executive business jet prepared for a non-scheduled flight at sunset",
    },
  ],
  "freighter-operations": [
    {
      src: "/images/freighter/freighter_hero_cargo_aircraft.jpg",
      alt: "Freighter aircraft loading cargo pallets through the nose door",
    },
    {
      src: "/images/generated-heroes/freighter-operations-hero.png",
      alt: "Cargo aircraft being loaded with air freight during blue hour",
    },
  ],
  "ato-gto": [
    {
      src: "/images/ato-gto/ato_gto_hero_business_jet.jpg",
      alt: "Business jet parked with the airstair down",
    },
    {
      src: "/images/generated-heroes/ato-gto-hero.png",
      alt: "Modern full-flight simulator used for professional aviation training",
    },
  ],
  "cpl-atpl": [
    {
      src: "/images/cpl-atpl/cpl_atpl_hero_pilots_cockpit.jpg",
      alt: "Professional pilots working inside an aircraft cockpit",
    },
    {
      src: "/images/generated-heroes/cpl-atpl-hero.png",
      alt: "Commercial pilots preparing an airliner cockpit at sunrise",
    },
  ],
  achievements: [
    {
      src: "/images/about/about_hero_aircraft.jpg",
      alt: "Airliner lined up on the runway with the control tower behind",
    },
    {
      src: "/images/generated-heroes/achievements-hero.png",
      alt: "Aviation operations team coordinating aircraft movements at dusk",
    },
  ],
} as const satisfies Record<string, readonly HeroImageItem[]>;

