import preview from "../../../.storybook/preview";
import { slides } from "../../../examples/event-promo/slides";
import { GalleryPreview } from "../decorators";

function EventPromoCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/event-promo.pdf"
      title="Event Promo Carousel"
      description="Promote a conference, a meetup or a webinar, with ready-made slides and the purple theme."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/Event Promo Carousel",
  component: EventPromoCarouselGallery,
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
