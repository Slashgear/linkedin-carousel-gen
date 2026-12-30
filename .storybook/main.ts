import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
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
          "CodeSlide",
          "ComparisonSlide",
          "BeforeAfterSlide",
          "StatsSlide",
          "ChartSlide",
          "QuoteSlide",
          "ImageTextSlide",
          "ProfileSlide",
          "CTASlide",
        ],
        "Components",
        ["Slide", "Title", "Subtitle", "Badge", "Footer", "Pagination"],
        "Galleries",
        [
          "Pollinator Count Carousel",
          "CLI Release Carousel",
          "Film Festival Carousel",
          "Tips Carousel",
          "Product Launch Carousel",
          "Event Promo Carousel",
        ],
        "Theme",
      ],
    },
  ],
  staticDirs: ["../assets/placeholders", { from: "../assets/fonts", to: "/fonts" }],
});
