import preview from "../../../.storybook/preview";
import { slides } from "../../../examples/cli-release/slides";
import "./fonts.css";
import { GalleryPreview } from "../decorators";

function CliReleaseCarouselGallery() {
  return (
    <GalleryPreview
      slides={slides}
      pdfUrl="downloads/cli-release.pdf"
      title="CLI Release Carousel"
      description="A monospaced font, code, a terminal and a chart, without any image file."
    />
  );
}

const meta = preview.meta({
  title: "Galleries/CLI Release Carousel",
  component: CliReleaseCarouselGallery,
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
