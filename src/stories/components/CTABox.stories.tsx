import type { Meta, StoryObj } from "@storybook/react-vite";
import { CTABox, Slide } from "../../slides/components";

/**
 * Box with an action and its link.
 *
 * - **Use it** on the last slide. The link is not clickable in the PDF: put it in the text of the post too.
 */
const meta: Meta<typeof CTABox> = {
  title: "Components/CTABox",
  component: CTABox,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CTABox>;

/** An action and a short link. */
export const Default: Story = { args: { title: "Learn more", url: "example.com" } };
