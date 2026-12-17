import { MediaAttribution } from "@teamimpact/veda-ui-blocks";
import { withBasePath } from "@/app/_utilities/base-path.helpers";
import { makeCardSimpleProps } from "@/app/_utilities/content.helpers";
import {
  subscriptPollutantSymbols,
  subscriptPollutantSymbolsIn,
} from "@/app/_utilities/pollutants.helpers";
import { typedMap } from "@/app/_utilities/typed.helpers";
import {
  ContentHeading,
  ImageComparison,
  Section,
  SectionCardSimple,
  SectionCardTextOnly,
  SectionHeading,
  SectionLinks,
} from "@/app/components";
import { AppImage } from "@/app/components/AppImage";
import { AppLinkStyled } from "@/app/components/AppLink";
import { AppVideo } from "@/app/components/AppVideo";
import { StacCompareBlock, StacSingleLayerBlock } from "@/app/components/blocks";
import type { ContentBlock } from "@/app/site-config/types";

export const ContentBlockRenderer = ({
  block,
  isMultiColumnLayout,
  className,
}: {
  block: ContentBlock;
  isMultiColumnLayout?: boolean;
  className?: string;
}) => {
  const sectionProps = { isMultiColumnLayout, className };

  switch (block.type) {
    case "text":
      return (
        <Section {...sectionProps}>
          {block.heading && (
            <ContentHeading heading={block.heading} headingLevel={block.headingLevel} />
          )}
          {block.paragraphs.map((p, i) => (
            <p
              // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reorders
              key={i}
              className={`line-height-sans-5${i === 0 && !block.heading ? " margin-top-0" : ""}`}
            >
              {subscriptPollutantSymbolsIn(p)}
            </p>
          ))}
          {block.callToAction && (
            <AppLinkStyled
              href={block.callToAction.href}
              isExternal={block.callToAction.isExternal}
              variant="button"
            >
              {block.callToAction.label}
            </AppLinkStyled>
          )}
        </Section>
      );

    case "list":
      return (
        <Section {...sectionProps}>
          {block.heading && (
            <ContentHeading heading={block.heading} headingLevel={block.headingLevel} />
          )}
          <ul className="usa-list">
            {block.items.map((item, i) =>
              typeof item === "string" ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reorders
                <li key={i}>{subscriptPollutantSymbols(item)}</li>
              ) : (
                <li key={item.href}>
                  <AppLinkStyled href={item.href}>
                    {subscriptPollutantSymbols(item.label)}
                  </AppLinkStyled>
                </li>
              ),
            )}
          </ul>
        </Section>
      );

    case "note":
      return (
        <Section {...sectionProps}>
          <div
            role="note"
            className="bg-primary-lightest border-left-1 border-primary radius-right-md padding-top-2 padding-bottom-105 padding-x-3 margin-bottom-4"
          >
            {block.label && (
              <p className="font-mono-3xs text-primary text-uppercase margin-top-0 margin-bottom-105">
                {block.label}
              </p>
            )}
            <p className="text-base-darkest line-height-sans-5 margin-0">
              {subscriptPollutantSymbols(block.text)}
            </p>
          </div>
        </Section>
      );

    case "slider":
      return (
        <Section {...sectionProps}>
          <ImageComparison
            before={block.before}
            after={block.after}
            sizes="(max-width: 1024px) 100vw, 768px"
          />
        </Section>
      );

    case "video":
      return (
        <Section {...sectionProps}>
          {block.heading && (
            <ContentHeading heading={block.heading} headingLevel={block.headingLevel} />
          )}
          {block.src ? (
            <AppVideo
              src={block.src}
              controls
              controlsList="nodownload"
              preload="metadata"
              style={{ aspectRatio: "auto 16 / 9" }}
              className="width-full display-block"
            >
              {block.captionsSrc ? (
                <track
                  kind="captions"
                  src={withBasePath(block.captionsSrc)}
                  srcLang="en"
                  label="English"
                  default
                />
              ) : (
                <track kind="captions" />
              )}
            </AppVideo>
          ) : (
            <div className="width-full bg-base-lightest display-flex flex-align-center flex-justify-center height-card padding-x-4">
              <p className="text-base margin-0">Video coming soon</p>
            </div>
          )}
          {block.caption && (
            <p className="font-body-sm text-base margin-top-1">
              {subscriptPollutantSymbols(block.caption)}
            </p>
          )}
        </Section>
      );

    case "image":
      return (
        <Section {...sectionProps}>
          <figure className="margin-0">
            <div className="position-relative" style={{ width: block.maxWidth ?? "100%" }}>
              <AppImage
                src={block.src}
                alt={block.alt}
                width={block.width}
                height={block.height}
                unoptimized={block.unoptimized}
                style={{ width: "100%", height: "auto" }}
              />
              {block.attribution && <MediaAttribution {...block.attribution} />}
            </div>
            {block.caption && (
              <figcaption className="font-body-sm text-base margin-top-1">
                {subscriptPollutantSymbols(block.caption)}
              </figcaption>
            )}
          </figure>
        </Section>
      );
    case "stacSingleLayer":
      return (
        <Section {...sectionProps}>
          {block.heading && (
            <ContentHeading heading={block.heading} headingLevel={block.headingLevel} />
          )}
          <StacSingleLayerBlock block={block} />
        </Section>
      );

    case "stacCompare":
      return (
        <Section {...sectionProps}>
          {block.heading && (
            <ContentHeading heading={block.heading} headingLevel={block.headingLevel} />
          )}
          <StacCompareBlock block={block} />
        </Section>
      );

    case "sectionCardSimple":
      return (
        <SectionCardSimple
          {...sectionProps}
          description={block.description}
          sectionHeading={
            block.heading && (
              <SectionHeading {...(block.href ? { href: block.href } : {})}>
                {subscriptPollutantSymbols(block.heading)}
              </SectionHeading>
            )
          }
          cards={typedMap(block.cards, makeCardSimpleProps)}
        />
      );

    case "cardTextOnly":
      return <SectionCardTextOnly section={block} />;

    case "links":
      return <SectionLinks section={block} />;
  }
};
