import type { CardProps, MediaAttributionProps } from "@teamimpact/veda-ui-blocks";
import { AppLink } from "@/app/components/AppLink";
import { AppVideo } from "@/app/components/AppVideo";

const IMAGE_ATTRIBUTION: MediaAttributionProps = {
  author:
    "NASA's Global Modeling Assimilation Office (GMAO) and Scientific Visualization Studio (SVS)",
  mediaType: "video",
  position: "top-right",
  sourceUrl:
    "https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005572/Aerosols_AnnotationsLabel_1920x1080_30p.mp4",
} as const;

export const MOCK_CARD_MASTHEAD: CardProps<typeof AppLink> = {
  callToAction: {
    as: AppLink,
    href: "/tools",
    label: "Explore the Tool Catalog  → ",
    variant: "button",
  },
  className: "blocks-card--homepage",
  colorMode: "brand",
  description:
    "AIR4US is a multi-agency initiative, integrating authoritative air-quality data to support local action and evidence-based decisions.",
  image: (
    <AppVideo
      src="https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005572/Aerosols_AnnotationsLabel_1920x1080_30p.mp4"
      autoPlay
      loop
      muted
      playsInline
      style={{
        transform: "scale(1.25)",
        transformOrigin: "left center",
        objectPosition: "left center",
      }}
    />
  ),
  imageAttribution: IMAGE_ATTRIBUTION,
  isMastHead: true,
  children: null,
  title: (
    <h1 className="font-heading-2xl text-light text-white margin-0">
      A unified <span className="text-accent-cool">air-quality</span> data platform to support
      decision making
    </h1>
  ),
};
