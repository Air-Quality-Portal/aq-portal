import type { Tutorial, TutorialVideo } from "@/app/site-config/types";

export const TUTORIAL_VIDEOS_ROUTE = "/resources/tutorials";

/*
 * Each entry populates the video's tutorial card on /resources (title,
 * description, duration, level), via makeTutorialVideoCard.
 *
 * Videos are large, so the actual files are stored in S3 and are served via CloudFront.
 * Captions are stored locally in `public/`:
 * they are small in size, can be treated as code,
 * and a <track> that loads captions from the same host does not need to handle CORS headers
 */
export const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    slug: "getting-started-with-air4us",
    title: "Getting Started with AIR4US",
    description: "An introductory video guide to the AIR4US user interface and basic functions.",
    duration: "30 MIN",
    level: "beginner",
    videoSrc:
      "https://d214pa5uibriie.cloudfront.net/AIR4US%20Getting%20Started%20Guide%20-%20Recording%202026-12-08.mp4",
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
