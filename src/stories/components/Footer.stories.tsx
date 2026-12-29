import preview from "../../../.storybook/preview";
import { Footer, Slide, Subtitle, Title } from "../../slides/components";

/**
 * Logo, text and pagination at the bottom of a slide.
 *
 * - **Use it** as the last element of a `Slide`, with the same props on all the slides. The cover usually doesn't need it.
 * - **Logo:** an SVG, in a version that is readable on your background.
 */
const meta = preview.meta({
  title: "Components/Footer",
  component: Footer,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme}>
        <Title theme={args.theme}>The footer stays at the bottom</Title>
        <Subtitle theme={args.theme}>Whatever the height of the content above it</Subtitle>
        <Story />
      </Slide>
    ),
  ],
});

/** The most common one. */
export const LogoAndPagination = meta.story({
  args: { logoUrl: "logo.svg", current: 2, total: 5 },
});

/** A website or a handle next to the logo. */
export const WithText = meta.story({
  args: { logoUrl: "logo.svg", children: "example.com", current: 2, total: 5 },
});

/** Only the position in the carousel. */
export const PaginationOnly = meta.story({
  args: { current: 2, total: 5 },
});

/** Without `current` and `total`, there is no pagination. */
export const TextOnly = meta.story({
  args: { children: "@devtips" },
});
