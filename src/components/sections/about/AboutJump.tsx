import { Container } from "@/components/ui";

const links = [
  { href: "#why", label: "Why Polaris" },
  { href: "#team", label: "Our team" },
];

/**
 * Compact anchor row for the main About Us sections.
 */
export function AboutJump() {
  return (
    <Container as="nav" aria-label="On this page" className="pt-8">
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              /* prev: "... px-3.5 py-2 text-[13px] font-medium ..." */
              className="inline-flex items-center rounded-full border border-(--border) bg-(--card) px-3.5 py-2 text-sm font-medium text-(--heading) transition-colors hover:border-(--accent)/40 hover:bg-(--nav-hover-bg) hover:text-(--accent)"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
