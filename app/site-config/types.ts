import type {
  CardDetailedProps,
  GeoConfigProviderProps,
  MediaAttributionProps,
  StacCompareMapProps,
  StacSingleLayerMapProps,
} from "@teamimpact/veda-ui-blocks";
import type { ReactNode } from "react";
import type { CardSimplePropsArgs } from "@/app/_utilities/content.helpers";

export const CONTENT_TYPES = {
  dataset: { route: "/data-catalog", label: "product" },
} as const satisfies Record<ContentType, { route: string; label: string }>;

export type ContentHeadingLevel = "h2" | "h3" | "h4";

export type IterableItemWithId<T> = T & { id: string };

export type DatasetMetadataEntry = {
  label: string;
  /** A single value, or several values that belong to the same field. Accepts ReactNode for rich content (e.g. links). */
  value: string | string[] | ReactNode;
  /**
   * How to join a multi-value `value`, e.g. `", "` or `" / "`. Defaults to a
   * space. Use `"\n"` to render each value on its own line.
   */
  delimiter?: string;
};

export const TAG_FILTER_CATEGORIES = ["Data Type", "Latency", "Parameter", "Topic"] as const;
export type TagFilterCategory = (typeof TAG_FILTER_CATEGORIES)[number];
export type DatasetTagGroup = { category: TagFilterCategory; values: string[] };
export type DatasetMetadata = {
  /** Topic tags used to generate dataset filters and shown on catalog and related-dataset cards. Not rendered in the sidebar. */
  tags?: DatasetTagGroup[];
  /** Labeled properties of the dataset, rendered in the detail page sidebar. */
  fields?: Record<string, DatasetMetadataEntry>;
};

export type CatalogRoute = string;

export type CatalogSearchParams = {
  query: string;
  selectedTags: string[];
};

type GeoConfig = Omit<GeoConfigProviderProps, "children">;

export type ContentBlock =
  | {
      type: "text";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      paragraphs: ReactNode[];
      callToAction?: { label: string; href: string; isExternal?: boolean };
    }
  | {
      type: "list";
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      items: (string | { label: string; href: string })[];
    }
  | { type: "note"; text: string; label?: string }
  | { type: "slider"; before: { src: string; alt: string }; after: { src: string; alt: string } }
  | {
      type: "video";
      src: string;
      /** Video WebVTT captions, served from this app (e.g. `/captions/x.vtt`). */
      captionsSrc?: string;
      heading?: string;
      headingLevel?: "h2" | "h3" | "h4";
      caption?: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      maxWidth?: string;
      caption?: string;
      /** Image credit, rendered as a badge overlaid on the image. */
      attribution?: MediaAttributionProps;
      /** Skip the Next.js image optimizer (e.g. remote placeholder services that serve SVG). */
      unoptimized?: boolean;
    }
  | (StacSingleLayerMapProps &
      GeoConfig & {
        type: "stacSingleLayer";
        heading?: string;
        headingLevel?: "h2" | "h3" | "h4";
      })
  | (StacCompareMapProps &
      GeoConfig & {
        type: "stacCompare";
        heading?: string;
        headingLevel?: "h2" | "h3" | "h4";
      })
  | {
      type: "sectionCardSimple";
      heading?: string;
      href?: CatalogRoute;
      description?: string;
      cards: CardSimplePropsArgs[];
    }
  | ({ type: "cardTextOnly" } & CardTextOnlySection)
  | ({ type: "links" } & LinkSection);

export type ContentType = DatasetContent["contentType"];

export type DatasetFilterOption = {
  label: string;
  value: string;
};
export type DatasetFilter = {
  id: string;
  label: TagFilterCategory;
  options: DatasetFilterOption[];
};

export type DatasetContent = {
  id: string;
  contentType: "dataset";
  title: string;
  thumbnailImage: {
    src: string;
    alt: string;
    attribution?: string;
    attributionLink?: string;
  };
  description?: string;
  metadata: DatasetMetadata;
  mastheadImage: MastheadImage;
  actions?: {
    primary: DatasetAction;
    secondary?: DatasetAction;
  };
  body?: ContentBlock[];
  linkSections?: LinkSection[];
  tutorials?: TutorialSection;
  citation?: DatasetCitationSection;
  relatedDatasets?: RelatedDatasetsSection;
};

export type DatasetCitationSection = {
  /** @default "Cite this dataset" */
  heading?: string;
  text: string | ReactNode;
};

export type RelatedDatasetsSection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  description?: string;
  /** Ids of datasets in the catalog to display. Card content is derived from each dataset. */
  datasetIds: string[];
};

export type CardTag = NonNullable<CardDetailedProps["tags"]>[number];

/** Adapt domain content into this with a `make*CardSection` helper rather than adding fields here. */
export type CardTextOnlyItem = {
  id: string;
  title: string;
  href?: string;
  isExternal?: boolean;
  description?: string;
  /** Rendered above the title, since these cards carry no image to lay it over. */
  tagPrimary?: CardTag;
  tags?: CardTag[];
  callToAction?: { label: string; href: string; isExternal?: boolean };
};

export type CardTextOnlySection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  lead?: string;
  items: CardTextOnlyItem[];
};

export type LinkSection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  lead?: string;
  links: { label: string; href: string; isExternal?: boolean }[];
};

export type TutorialLevel = "beginner" | "intermediate" | "advanced";

export type Tutorial = {
  title: string;
  description?: string;
  href: string;
  duration?: string;
  level?: TutorialLevel;
};

/** A tutorial video with its own page at `/resources/tutorials/[slug]`. */
export type TutorialVideo = Omit<Tutorial, "href"> & {
  slug: string;
  /** Video file URL; may be on another host. */
  videoSrc: string;
  /**
   * English WebVTT captions in `public/`, e.g. `/captions/x.vtt`. Must be served
   * by this app. Omit when a video has no captions yet.
   */
  captionsSrc?: string;
};

export type TutorialSection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  lead?: string;
  tutorials: Tutorial[];
};

/**
 * A card that links somewhere and carries plain-string tags. Holds no
 * presentation values, so it is JSON-serializable and can be authored in a CMS.
 * `makeTaggedCardSection` turns the tags into styled ones at render time and
 * derives each link's external flag from its href.
 */
export type TaggedCardItem = {
  id: string;
  title: string;
  href: string;
  description?: string;
  tags?: string[];
  callToAction?: { label: string; href: string };
};

export type TaggedCardSection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  lead?: string;
  items: TaggedCardItem[];
};

/**
 * Where a workshop sits relative to now: still to come, under way, or over.
 * A `current` workshop lists under the upcoming tab and keeps its registration.
 */
export type WorkshopPhase = "upcoming" | "current" | "past";

/** The tab that lists a workshop. `upcoming` holds both upcoming and current ones. */
export type WorkshopStatus = "upcoming" | "past";

export type WorkshopItem = {
  id: string;
  title: string;
  href?: string;
  /**
   * Exact UTC instant the workshop starts, e.g. "2026-10-20T15:00:00Z".
   * Required: a workshop whose start date is missing or malformed is not
   * listed at all.
   */
  startDate: string;
  /**
   * Exact UTC instant the workshop ends, for events that run over time.
   */
  endDate?: string;
  description?: string;
  tags?: string[];
  /**
   * Keep these actions separate so a past workshop's "View recording" button
   * cannot accidentally use its registration URL. The card adapter shows the
   * registration action until the workshop ends and the recording action
   * afterward.
   */
  callToActions: {
    registration?: { label: string; href?: string | null };
    recording?: { label: string; href?: string | null };
  };
};

export type WorkshopSection = {
  heading?: string;
  headingLevel?: ContentHeadingLevel;
  lead?: string;
  workshops: WorkshopItem[];
};

export type ToolContent = {
  id: string;
  title: string;
  fullname: string;
  description?: string;
  /** External URL the card title links to. */
  href: string;
  /** Primary tag shown over the image, e.g. "Agency". */
  tagPrimary?: string;
  /** Tags shown below the description. */
  additionalTags?: string[];
  thumbnailImage: {
    src: string;
    alt: string;
    attribution?: string;
    attributionLink?: string;
  };
  isFeatured?: boolean;
};

export type DatasetAction = {
  label: string;
  href: string;
  isExternal?: boolean;
};

type MastheadImage = {
  src: string;
  alt: string;
  caption?: string;
  attribution?: string;
  attributionLink?: string;
};
