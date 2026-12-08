import { Icon } from "@/components/ui/Icon";
import { Container, SectionHeading } from "@/components/ui";
import { freighterContent } from "@/content/services/freighter-operations";

/**
 * The twelve service cards.
 *
 * Grid steps 4 -> 2 -> 1 columns, matching the design's 1000px and 460px
 * breakpoints. Card text is centred, and the title carries a min-height on
 * desktop so single- and double-line titles keep their rules and body copy on
 * the same baseline across a row; the design drops that below 768px where the
 * grid narrows and the alignment no longer matters.
 */
export function FreighterServices() {
  const { services } = freighterContent;

  return (
    <Container as="section" aria-labelledby="freighter-services" className="pt-4 pb-7 md:pt-9 md:pb-11">
      <SectionHeading
        titleId="freighter-services"
        title={services.title}
        icon={services.icon}
        flanked
        uppercase
        className="mb-6 md:mb-9"
      />

      <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-(--border) bg-(--card) p-6 text-center shadow-card md:px-5 md:py-[26px]"
          >
            <Icon name={item.icon} size={28} className="mx-auto mb-3.5 text-(--accent)" />
            <h3 className="text-sm leading-[1.45] font-semibold md:min-h-11">{item.title}</h3>
            <span className="mx-auto my-3.5 block h-[3px] w-7 rounded-sm bg-(--accent)" />
            <p className="m-0 text-base leading-relaxed text-(--text)">{item.description}</p>
          </article>
        ))}
      </div>
    </Container>
  );
}
