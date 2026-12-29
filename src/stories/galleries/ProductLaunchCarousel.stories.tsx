import preview from "../../../.storybook/preview";
import { slides } from "../../../examples/product-launch/slides";
import { GalleryPreview } from "../decorators";

function ProductLaunchCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/product-launch.pdf"
      title="Product Launch Carousel"
      description="Announce a product or a feature, with ready-made slides and the green theme."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/Product Launch Carousel",
  component: ProductLaunchCarouselGallery,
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
