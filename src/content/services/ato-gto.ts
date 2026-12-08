import type { ServiceDetail } from "@/types";

/** Copy transcribed from docs/reference/page_screenshots/ato_gto.png. */
export const atoGto: ServiceDetail = {
  slug: "ato-gto",
  title: "ATO / GTO",
  href: "/ato-gto",
  icon: "cube",
  image: "/images/ato-gto/ato_gto_hero_airstair.webp",
  imageAlt: "Aircraft on stand with the airstair down and ground crew at work",
  excerpt: "Aircraft and Ground Training Organisation programmes.",
  eyebrow: "ATO/GTO",
  // prev: ["Aircraft Training &", "Ground Training", "Organization"], then
  // ["Aircraft Training &", "Ground Training", "Organisation"]. Neither is the
  // DGCA's term: it approves an "Approved Training Organisation" (ATO), so the
  // hero now says that. `accentFrom: 1` puts the accent colour on the second
  // line, matching the two-line headings on the other service pages.
  heading: ["Approved Training", "Organisations"],
  accentFrom: 1,
  // prev: "Comprehensive training programmes and operational support for aviation professionals and organizations, ensuring safety, compliance, and excellence in aviation operations."
  intro:
    "Comprehensive training programmes and operational support for aviation professionals and organisations  ensuring safety, compliance, and excellence in aviation operations.",
  /*
   * PREVIOUS — the highlights panel that rendered directly under the ATO/GTO
   * hero (Expert Instructors / Global Standards / Career Advancement), removed
   * on request. ServicePage only renders that block when `highlights` is
   * non-empty, so emptying the array drops it on THIS page alone — NSOP and
   * Scheduled Operators keep theirs.
   *
   * Restore by swapping the empty array below for this one:
   *
   * highlights: [
   *   {
   *     title: "Expert Instructors",
   *     description:
   *       "Our team of experienced instructors delivers world-class training with real-world expertise and modern methodologies.",
   *     icon: "graduation-cap",
   *   },
   *   {
   *     title: "Global Standards",
   *     description:
   *       "Training programmes aligned with international aviation standards and regulatory requirements for safety and compliance.",
   *     icon: "shield-check",
   *   },
   *   {
   *     title: "Career Advancement",
   *     description:
   *       "Empowering aviation professionals with the skills and certifications needed to excel in their aviation careers.",
   *     icon: "trending-up",
   *   },
   * ],
   */
  highlights: [],
  about: {
    icon: "graduation-cap",
    blocks: [
      {
        heading: "Approved Training Organisations",
        paragraphs: [
          "Approved Training Organisations (ATOs) play a crucial role in the aviation sector, providing certified training programmes for pilots, and other aviation professionals.",
          "Under the Directorate General of Civil Aviation (DGCA), ATOs in India are regulated to ensure that they meet the highest standards of aviation training.",
          "These organisations must adhere to strict guidelines regarding curriculum, facilities, instructors, and safety measures. ATOs are granted approval by the DGCA after a thorough evaluation process, ensuring that their training programmes are aligned with national and international aviation standards.",
          "The DGCA regularly audits ATOs to maintain the quality and integrity of aviation training, which is essential for the safety and efficiency of civil aviation in India.",
        ],
      },
      {
        heading: "How  Polaris Aviation Supports ATOs",
        paragraphs: [
          "By leveraging  Polaris Aviation ’s expertise in DGCA regulations and strategic consulting, ATOs can ensure they not only meet all necessary compliance requirements but also position themselves for long-term success and growth in the Indian aviation market.",
          // prev: "... Approved Training Organizations (ATOs) ... a range of specialized services."
          " Polaris Aviation can play a significant role in supporting Approved Training Organisations (ATOs) in India with regulatory compliance and strategic consulting by offering a range of specialised services.",
        ],
      },
    ],
    footnote: {
      before: "For more information, visit ",
      linkLabel: "www.dgca.gov.in",
      linkHref: "https://www.dgca.gov.in",
      after: ".",
    },
  },
  programmes: [
    {
      // prev: "Aircraft Training Organization (ATO)" / "...pilot training programmes..."
      title: "Aircraft Training Organisation (ATO)",
      description:
        "Professional pilot training programmes designed to build skills, confidence, and career opportunities.",
      image: "/images/ato-gto/ato_cockpit_training.webp",
      imageAlt: "Pilot at the controls of a light aircraft with the instrument panel in view",
      items: [
        // prev: "Pilot Training Programs"
        "Pilot Training Programmes",
        "Type Rating Courses",
        "Instrument Rating",
        "Multi-Engine Training",
        "Instructor Training",
        "Advanced Aviation Training",
      ],
    },
    {
      // prev: "Ground Training Organization (GTO)" / "...ground training programmes..."
      title: "Ground Training Organisation (GTO)",
      description:
        "Comprehensive ground training programmes covering essential aviation knowledge and regulations.",
      image: "/images/ato-gto/gto_ground_training_room.webp",
      imageAlt: "Ground training classroom with trainees facing a presentation screen",
      items: [
        "Aviation Regulations",
        "Navigation & Meteorology",
        "Aircraft Systems",
        "Safety Management",
        "Aviation English",
        "Human Factors in Aviation",
      ],
    },
  ],
  /*
   * PREVIOUS — the "Why Choose Polaris ATO/GTO" panel, removed on request.
   * ServicePage renders that block only when BOTH `whyChoose` and
   * `whyChooseTitle` are set, so dropping them removes it on this page alone.
   * Both fields are optional on ServiceDetail (NSOP never had them).
   *
   * Restore by uncommenting:
   *
   * whyChooseTitle: "Why Choose Polaris ATO/GTO",
   * whyChoose: [
   * {
   * title: "Quality Training",
   * description: "High-quality training with modern facilities and advanced technology.",
   * icon: "award",
   * },
   * {
   * title: "Industry Recognition",
   * // prev: "Recognized certifications ..."
   * description: "Recognised certifications that are respected worldwide by aviation authorities.",
   * icon: "globe",
   * },
   * {
   * // prev: "Flexible Programs" / "Customized training schedules ..."
   * title: "Flexible Programmes",
   * description: "Customised training schedules to meet your specific goals and requirements.",
   * icon: "map-pin-check",
   * },
   * {
   * title: "Ongoing Support",
   * description: "Continuous support throughout your training journey and beyond graduation.",
   * icon: "headset",
   * },
   * {
   * title: "Career Placement",
   * description: "Assistance with career placement and industry connections worldwide.",
   * icon: "building",
   * },
   * ],
   */
  gridTitle: "We'll Help Manage Your Business",
  gridIcon: "clipboard-check",
  gridColumns: 4,
  offerings: [
    { title: "Aircraft Rules", icon: "scale" },
    { title: "Civil Aviation Requirements", icon: "clipboard-check" },
    { title: "AIP / AIC / Circulars", icon: "document" },
    { title: "CAP 7100", icon: "book-check" },
    { title: "Personnel Approvals / Training", icon: "user-check" },
    { title: "FSTD Approvals", icon: "badge-check" },
    { title: "Continuing Compliance", icon: "shield-check" },
    { title: "SQMS", icon: "clipboard-list" },
    { title: "Miscellaneous", icon: "folder" },
  ],
  closing: {
    title: ["Ready to Start Your Aviation Career?"],
    body:
      // prev: "Join thousands of successful aviation professionals who started their journey with Polaris ATO/GTO programmes."
      // "thousands" contradicts the site's own figures (5+ professionals, 80+ years)
      // and is not a claim Polaris can evidence. Reworded to what is verifiable.
      "Train with instructors who have built and audited DGCA-approved training organisations, and take the next step in your aviation career with Polaris.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
};
