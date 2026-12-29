import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  storySorts: [
    {
      order: [
        "Introduction",
        "Guides",
        ["Getting Started", "Which Slide to Choose", "Your Brand from A to Z", "Usage", "Themes"],
        "Slides",
        // In the order of a carousel
        [
          "CoverSlide",
          "ProblemSlide",
          "SolutionSlide",
          "ListSlide",
          "ProcessSlide",
          "ChecklistSlide",
          "ComparisonSlide",
          "StatsSlide",
          "QuoteSlide",
          "ImageTextSlide",
          "ProfileSlide",
          "CTASlide",
        ],
        "Components",
        ["Slide", "Title", "Subtitle", "Badge", "Footer", "Pagination"],
        "Galleries",
        "Theme",
      ],
    },
  ],
  staticDirs: ["../assets/placeholders", { from: "../assets/fonts", to: "/fonts" }],
};

export default config;
