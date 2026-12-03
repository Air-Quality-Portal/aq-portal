import type { ContentBlock } from "@/app/site-config/types";

const FEEDBACK_FORM_URL = "https://forms.gle/SY7BcoziPn3MrXBH8";

export type AboutPageBody = {
  body: ContentBlock[];
};

export const ABOUT_PAGE_BODY: AboutPageBody = {
  body: [
    {
      type: "text",
      heading: "A Multi-Agency Platform for Integrating Air Quality Information",
      headingLevel: "h2",
      paragraphs: [
        "The Air-quality Information Resource for the United States (AIR4US) helps lower the barriers to integrate information between air-quality remote sensing observations, model outputs, and in-situ monitors. By streamlining air-quality data from multiple organizations, AIR4US brings critical data together in one unified location to help air quality management working at local to national scales. AIR4US also aims to develop new future data integration capabilities based on stakeholder priorities.",
      ],
    },
    {
      type: "image",
      src: "/img/about/about-earth.webp",
      alt: "A high-resolution image of Earth from space, showing North America, Central America, the Gulf of America, and surrounding oceans with visible cloud formations.",
      attribution: {
        author: "Blue Marble 2012 (NASA/NOAA)",
        sourceUrl: "https://www.nasa.gov/image-article/blue-marble-2012/",
      },
      width: 700,
      height: 700,
      maxWidth: "700px",
    },

    {
      type: "text",
      heading: "Our Partners",
      headingLevel: "h2",
      paragraphs: [
        "AIR4US is a cross-agency effort working to create an impactful air-quality information system to support data-driven decision making. Our primary collaborators and partners include federal scientific authorities such as NASA, the Environmental Protection Agency (EPA), and the National Oceanic and Atmospheric Administration (NOAA). Each contributor brings a unique air-quality data portfolio and expertise, which when combined, provide a comprehensive picture of past, current, and future air quality.",
      ],
    },

    {
      type: "text",
      heading: "Technical Support and Stakeholder Network",
      headingLevel: "h3",
      paragraphs: [
        <>
          Beyond these central agencies, the partnership draws vital technical integration and
          testing support from{" "}
          <a href="https://haqast.wisc.edu/" target="_blank" rel="noopener noreferrer">
            NASA&apos;s Health and Air-Quality Applied Sciences Team (HAQAST)
          </a>
          , specifically through a dedicated Tiger Team. The initiative connects AIR4US to a broad
          network of end-user stakeholders from the U.S. air-quality management community through
          its user engagement group (
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfP2xHHgoaLJDAs9TIAh_xHdl6uYa8RpD7G-GD4HLXRirYXDg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
          >
            click to join
          </a>
          ).
        </>,
      ],
    },
    {
      type: "text",
      heading: "Feedback",
      headingLevel: "h2",
      paragraphs: [
        <>
          Your input is essential to helping us continuously improve the AIR4US Portal. As we expand
          our services, data visualization tools, and capacity-building efforts, we welcome your
          suggestions, bug reports, and feature requests. Please reach out to{" "}
          <a href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer">
            our team
          </a>{" "}
          to share your thoughts and ensure the platform meets your community&apos;s needs.
        </>,
      ],
    },

    {
      type: "text",
      heading: "Contact",
      headingLevel: "h2",
      paragraphs: [
        "Have questions about the AIR4US Portal, its datasets, or how to get involved? Reach out to the team below.",
      ],
      callToAction: {
        label: "Contact Us",
        href: FEEDBACK_FORM_URL,
        isExternal: true,
      },
    },
  ],
};
