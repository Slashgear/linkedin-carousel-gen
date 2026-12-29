import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer, Slide, Subtitle, Title } from "../../slides/components";

/**
 * Logo, text and pagination at the bottom of a slide.
 *
 * - **Use it** as the last element of a `Slide`, with the same props on all the slides. The cover usually doesn't need it.
 * - **Logo:** an SVG, in a version that is readable on your background.
 */
const meta: Meta<typeof Footer> = {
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
};

export default meta;
type Story = StoryObj<typeof Footer>;

/** The most common one. */
export const LogoAndPagination: Story = {
  args: { logoUrl: "logo.svg", current: 2, total: 5 },
};

/** A website or a handle next to the logo. */
export const WithText: Story = {
  args: { logoUrl: "logo.svg", children: "example.com", current: 2, total: 5 },
};

/** Only the position in the carousel. */
export const PaginationOnly: Story = {
  args: { current: 2, total: 5 },
};

/** Without `current` and `total`, there is no pagination. */
export const TextOnly: Story = {
  args: { children: "@devtips" },
};
