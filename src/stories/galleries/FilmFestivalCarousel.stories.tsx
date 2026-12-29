import preview from "../../../.storybook/preview";
import { slides } from "../../../examples/film-festival/slides";
import "./fonts.css";
import { GalleryPreview } from "../decorators";

function FilmFestivalCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/film-festival.pdf"
      title="Film Festival Carousel"
      description="A poster: huge titles, geometric shapes and different colors on each slide."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/Film Festival Carousel",
  component: FilmFestivalCarouselGallery,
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
