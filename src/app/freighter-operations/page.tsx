import type { Metadata } from "next";
// prev: import { BackToHome } from "@/components/layout/BackToHome";  — removed with the button.
import { Container } from "@/components/ui";

/**
 * Placeholder page.
 *
 * The hero and contact block were removed on request — this route shows nothing
 * but "Coming Soon" until the real freighter copy is ready.
 *
 * PREVIOUS PAGE BODY:
 *
 * import { FreighterHero } from "@/components/sections/freighter";
 * import { ContactBlock } from "@/components/sections/home";
 *
 * export default function FreighterOperationsPage() {
 *   return (
 *     <>
 *       <FreighterHero />
 *       <ContactBlock />
 *     </>
 *   );
 * }
 */

export const metadata: Metadata = {
  title: "Freighter Operations",
  description: "Cargo and freighter operations support — coming soon.",
  // Nothing to index while the page is a placeholder.
  robots: { index: false, follow: true },
};

export default function FreighterOperationsPage() {
  return (
    <Container
      as="section"
      aria-labelledby="freighter-title"
      className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center"
    >
      {/* prev: <BackToHome className="mb-8" /> — removed on request. */}
      <h1 id="freighter-title" className="text-[clamp(2rem,6vw,3rem)] font-bold">
        Coming Soon
      </h1>
    </Container>
  );
}
