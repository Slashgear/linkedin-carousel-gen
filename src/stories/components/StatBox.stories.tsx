import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slide, StatBox } from "../../slides/components";

/**
 * Key figure in a box.
 *
 * - **Use it** by two or three, side by side. For figures with a sentence, prefer `KeyValueRow`.
 */
const meta: Meta<typeof StatBox> = {
  title: "Components/StatBox",
  component: StatBox,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 24 }}>
          <Story />
        </div>
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StatBox>;

/** A figure and its label. */
export const Default: Story = { args: { value: "50+", label: "Participants" } };

/** Several boxes in a flex container. */
export const SideBySide: Story = {
  render: ({ theme }) => (
    <>
      <StatBox theme={theme} value="50+" label="Participants" />
      <StatBox theme={theme} value="12" label="Meetups a year" />
    </>
  ),
};
