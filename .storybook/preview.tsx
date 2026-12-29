/// <reference types="vite/client" />
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import { sizes, themes, withSlidePreview, withTheme } from "../src/stories/decorators";
import "./preview.css";

export default definePreview({
  addons: [addonDocs()],
  // A page with the props of each component
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    docs: {
      source: {
        // Storybook imports from the root of the package, which exports nothing
        transform: (code: string, { title }: { title: string }) =>
          code.replace(
            /(from ["']@slashgear\/linkedin-carousel-gen)(?=["'])/g,
            title.startsWith("Slides/") ? "$1/slides" : "$1/components",
          ),
      },
    },
    backgrounds: {
      options: {
        dark: { name: "dark", value: "#1a1a1a" },
        light: { name: "light", value: "#ffffff" },
        gray: { name: "gray", value: "#333333" },
      },
    },
  },
  globalTypes: {
    size: {
      description: "Size of the slides",
      toolbar: {
        title: "Size",
        icon: "grow",
        items: Object.entries(sizes).map(([value, height]) => ({
          value,
          title: `${value} (1080x${height})`,
        })),
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Theme of the slides",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: Object.keys(themes),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    size: "square",
    backgrounds: { value: "gray" },
    theme: "dark",
  },
  argTypes: {
    theme: {
      control: false,
      description: "Colors, fonts and spacing. Change it in the toolbar",
    },
  },
  decorators: [withSlidePreview, withTheme],
});
