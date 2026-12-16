import { Card } from "@teamimpact/veda-ui-blocks";
import { notFound } from "next/navigation";
import { BackToCatalogLink, ContentBlockRenderer, Section } from "@/app/components";
import { getTutorialVideo, TUTORIAL_VIDEOS } from "@/app/site-config/resources";

/* Prerender one page per configured video; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return TUTORIAL_VIDEOS.map(({ slug }) => ({ slug }));
}

export default async function TutorialVideoPage(props: PageProps<"/resources/tutorials/[slug]">) {
  const { slug } = await props.params;
  const video = getTutorialVideo(slug);

  if (!video) notFound();

  return (
    <Section>
      <Card className="height-masthead" isMastHead title={video.title} />
      <BackToCatalogLink href="/resources" label="Back to Resources" />

      <div className="grid-row">
        <div className="grid-col-12 desktop:grid-col-9">
          <ContentBlockRenderer
            block={{ type: "video", src: video.videoSrc, captionsSrc: video.captionsSrc }}
          />
        </div>
      </div>
    </Section>
  );
}
