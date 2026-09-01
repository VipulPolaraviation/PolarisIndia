import { Container } from "@/components/ui";

const links = [
  { href: "#why", label: "Why Polaris" },
  { href: "#team", label: "Our team" },
  { href: "#support", label: "How we help" },
  { href: "#contact", label: "Contact" },
  { href: "#location", label: "Find us" },
];

/**
 * Anchor row under the hero. About Us absorbed the Contact page, so the page is
 * long — this gives it a table of contents instead of making people scroll to
 * find the enquiry form.
 */
export function AboutJump() {
  return (
    <Container as="nav" aria-label="On this page" className="pt-8">
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="inline-flex items-center rounded-full border border-(--border) bg-(--card) px-3.5 py-2 text-[13px] font-medium text-(--heading) transition-colors hover:border-(--accent)/40 hover:bg-(--nav-hover-bg) hover:text-(--accent)"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
