import preview from "../../../.storybook/preview";
import { slides } from "../../../examples/tips-carousel/slides";
import { GalleryPreview } from "../decorators";

function TipsCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/tips-carousel.pdf"
      title="Tips Carousel"
      description="Share your knowledge, with ready-made slides and the blue theme."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/Tips Carousel",
  component: TipsCarouselGallery,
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
