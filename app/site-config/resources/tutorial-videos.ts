import type { Tutorial, TutorialVideo } from "@/app/site-config/types";

export const TUTORIAL_VIDEOS_ROUTE = "/resources/tutorials";

/*
 * Each entry also populates its tutorial card on /resources (title,
 * description, duration, level), via makeTutorialVideoCard.
 *
 * Videos are large, so they stay on CloudFront. Captions live in `public/`:
 * a <track> only loads from another host if that host sends CORS headers,
 * which CloudFront does not.
 */
export const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    slug: "getting-started-with-air4us",
    title: "Getting Started with AIR4US",
    description: "An introductory video guide to the AIR4US user interface and basic functions.",
    duration: "30 MIN",
    level: "beginner",
    videoSrc:
      "https://d214pa5uibriie.cloudfront.net/AIR4US%20Getting%20Started%20Guide%202026-11-24.mp4",
    captionsSrc: "/captions/getting-started-with-air4us.vtt",
  },
];

export const getTutorialVideo = (slug: string) => TUTORIAL_VIDEOS.find((v) => v.slug === slug);

/** The tutorial card for a video, linking to its page. */
export const makeTutorialVideoCard = ({
  slug,
  videoSrc: _videoSrc,
  captionsSrc: _captionsSrc,
  ...tutorial
}: TutorialVideo): Tutorial => ({
  ...tutorial,
  href: `${TUTORIAL_VIDEOS_ROUTE}/${slug}`,
});
