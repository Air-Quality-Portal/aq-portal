import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { makeTutorialVideoCard, TUTORIAL_VIDEOS, TUTORIAL_VIDEOS_ROUTE } from "./tutorial-videos";

describe("TUTORIAL_VIDEOS", () => {
  it("has unique slugs", () => {
    const slugs = TUTORIAL_VIDEOS.map((v) => v.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  const captioned = TUTORIAL_VIDEOS.filter((v) => v.captionsSrc);

  it.each(captioned)("$slug captions point to a WebVTT file in public/", ({ captionsSrc = "" }) => {
    expect(captionsSrc).toMatch(/^\/.+\.vtt$/);
    const vtt = readFileSync(path.join(process.cwd(), "public", captionsSrc), "utf8");
    expect(vtt.startsWith("WEBVTT")).toBe(true);
  });
});

describe("makeTutorialVideoCard", () => {
  it("links the card to the video page and drops media fields", () => {
    const [video] = TUTORIAL_VIDEOS;
    const card = makeTutorialVideoCard(video);
    expect(card.href).toBe(`${TUTORIAL_VIDEOS_ROUTE}/${video.slug}`);
    expect(card).not.toHaveProperty("videoSrc");
    expect(card).not.toHaveProperty("captionsSrc");
  });
});
