import type { Preview } from "@storybook/react-vite";
import {
  darkTheme,
  lightTheme,
  blueTheme,
  greenTheme,
  redTheme,
  purpleTheme,
  orangeTheme,
} from "../src/theme";
import { withSlidePreview } from "../src/stories/decorators";
import "./preview.css";

export const themes = {
  dark: darkTheme,
  light: lightTheme,
  blue: blueTheme,
  green: greenTheme,
  red: redTheme,
  purple: purpleTheme,
  orange: orangeTheme,
};

const preview: Preview = {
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
    options: {
      storySort: {
        order: [
          "Introduction",
          "Guides",
          ["Getting Started", "Your Brand from A to Z"],
          "Slides",
          "Components",
          "Galleries",
          "Theme",
        ],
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
  initialGlobals: {
    backgrounds: { value: "gray" },
  },
  argTypes: {
    theme: {
      control: "select",
      options: Object.keys(themes),
      mapping: themes,
      description: "Theme preset",
    },
  },
  args: {
    theme: darkTheme,
  },
  decorators: [withSlidePreview],
};

export default preview;
