import { writeFile } from "node:fs/promises";
import { renderSlidesToPdf } from "@slashgear/linkedin-carousel-gen/render";
import { CoverSlide, CTASlide, ListSlide } from "@slashgear/linkedin-carousel-gen/slides";
import { blueTheme } from "@slashgear/linkedin-carousel-gen/theme";

const slides = [
  <CoverSlide theme={blueTheme} title="5 Tips for *Better* Code" badge="TIPS" />,
  <ListSlide
    theme={blueTheme}
    title="The essentials"
    items={[
      { text: "Write tests first" },
      { text: "Keep functions small" },
      { text: "Document your decisions" },
    ]}
  />,
  <CTASlide theme={blueTheme} title="Ready to start?" ctaLabel="Learn more" ctaUrl="example.com" />,
];

await writeFile("carousel.pdf", await renderSlidesToPdf(slides, { lang: "en" }));
