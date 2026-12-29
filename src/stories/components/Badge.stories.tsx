import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Slide } from "../../slides/components";

/**
 * Small label in the accent color.
 *
 * - **Use it** for a category, a date or a link, in one to three words.
 * - **Layout:** put it in a `div` with `display: "flex"`, or it takes the whole width of the slide.
 */
const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <div style={{ display: "flex" }}>
          <Story />
        </div>
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Badge>;

/** A label above a title, for instance. */
export const Default: Story = { args: { children: "NEW" } };

/** With `style`, it can look like a button. It is not clickable in the PDF. */
export const Pill: Story = {
  args: {
    children: "example.com",
    style: { borderRadius: 60, padding: "20px 40px", fontSize: 36 },
  },
};
