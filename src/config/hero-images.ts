/**
 * The `generated-heroes` entries point at .webp, not the .png originals that
 * are still in the repo. Those PNGs are 1.4-2.0 MB each; the WebP versions are
 * 29-74 KB for the same on-screen result. `scripts/optimize-images.mjs`
 * produces them and the build verifies they are current.
 *
 * This matters because the static export sets `images: { unoptimized: true }`,
 * so `next/image` passes these straight through without resizing or
 * re-encoding — whatever is referenced here is exactly what visitors download.
 */
export interface HeroImageItem {
  src: string;
  alt: string;
}

export const heroImageSets = {
  home: [
    {
      // The hero photo is cut by a diagonal clip-path, so the aircraft must
      // sit clear of the left wedge AND off the right edge. The previous
      // picture (and the SpiceJet ones on About/Contact) had the aircraft
      // spanning the whole frame, so whichever way it was cropped an end was
      // lost. These three have margin on both sides.
      src: "/images/home/home_hero_runway.webp",
      alt: "IndiGo Airbus A320 in flight against a clear sky",
    },
    {
      // prev: home_apron_dawn.webp — a generic sunrise apron. Renamed as well
      // as replaced: the file is no longer a dawn shot.
      src: "/images/home/home_airliner_misty.webp",
      alt: "Akasa Air Boeing 737 on a misty apron at an Indian airport",
    },
  ],
  "scheduled-operators": [
    {
      // prev: a Turkish Airlines A321 at Istanbul, then a generic wide-body at
      // a jet bridge. Indian carrier now, which is who this page is written for.
      src: "/images/scheduled/scheduled_hero_airliner.webp",
      alt: "Air India aircraft at the jet bridges of an Indian airport terminal",
    },
    {
      src: "/images/scheduled/scheduled_ground_ops.webp",
      alt: "Ground crew and support vehicles working an aircraft stand",
    },
  ],
  nsop: [
    {
      src: "/images/nsop/nsop_hero_private_jet.webp",
      alt: "Business jet parked on the apron in front of an airport terminal",
    },
    {
      src: "/images/nsop/nsop_apron_fleet.webp",
      alt: "Line of business jets parked on an apron under an evening sky",
    },
  ],
  "freighter-operations": [
    {
      src: "/images/freighter/freighter_hero_cargo_aircraft.jpg",
      alt: "Freighter aircraft loading cargo pallets through the nose door",
    },
    {
      src: "/images/generated-heroes/freighter-operations-hero.webp",
      alt: "Cargo aircraft being loaded with air freight during blue hour",
    },
  ],
  "ato-gto": [
    {
      src: "/images/ato-gto/ato_gto_hero_airstair.webp",
      alt: "Aircraft on stand with the airstair down and ground crew at work",
    },
    {
      src: "/images/ato-gto/ato_gto_simulator.webp",
      alt: "Instructor and trainee at the controls of a flight simulator",
    },
  ],
  // prev: a "cpl-atpl" set (cpl_atpl_hero_pilots_cockpit.jpg and
  // generated-heroes/cpl-atpl-hero.webp). Removed with the route, and both
  // image files were deleted.
  achievements: [
    {
      // prev: /images/about/about_hero_aircraft.jpg — the same photograph the
      // About Us hero uses. It was the only image on the site rendering in two
      // places; /it-solution now has its own.
      src: "/images/it-solutions/it_solution_hero_flightdeck.webp",
      alt: "Modern glass flight deck with primary flight and navigation displays",
    },
    {
      src: "/images/it-solutions/it_solution_ops_team.webp",
      alt: "Operations control room with staff monitoring banks of system displays",
    },
  ],
} as const satisfies Record<string, readonly HeroImageItem[]>;

