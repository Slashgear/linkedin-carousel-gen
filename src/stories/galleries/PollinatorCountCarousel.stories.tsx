import preview from "../../../.storybook/preview";
import { createSlides } from "../../../examples/pollinator-count/slides";
import bumblebee from "../../../examples/pollinator-count/photos/buff-tailed-bumblebee.jpg";
import field from "../../../examples/pollinator-count/photos/cornflower-field.jpg";
import hoverfly from "../../../examples/pollinator-count/photos/marmalade-hoverfly.jpg";
import butterfly from "../../../examples/pollinator-count/photos/peacock-butterfly.jpg";
import redTailed from "../../../examples/pollinator-count/photos/red-tailed-bumblebee.jpg";
import "./fonts.css";
import { GalleryPreview } from "../decorators";

const slides = createSlides({ bumblebee, butterfly, hoverfly, redTailed, field });

function PollinatorCountCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/pollinator-count.pdf"
      title="Pollinator Count Carousel"
      description="Photos, a serif font and a light background. The PDF has descriptions for screen readers."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/Pollinator Count Carousel",
  component: PollinatorCountCarouselGallery,
  // The texts around the slides are dark
  globals: { backgrounds: { value: "light" } },
  parameters: {
    layout: "padded",
    slidePreview: false,
    // Their code is in examples/
    docs: { canvas: { sourceState: "none" } },
  },
});

export const Default = meta.story();
