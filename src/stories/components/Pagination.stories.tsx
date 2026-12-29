import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, Slide } from "../../slides/components";

/**
 * Dots that show the position in the carousel.
 *
 * - **Use it** alone to place it where you want. For the bottom of the slide, prefer `Footer`.
 * - **Length:** up to about ten slides. More dots are hard to count.
 */
const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  args: { current: 2, total: 5 },
  argTypes: {
    current: { control: { type: "number", min: 1 } },
    total: { control: { type: "number", min: 1 } },
  },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ alignItems: "center", justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

/** The dot of the current slide is longer. */
export const Default: Story = {};

/** Positions start from 1. */
export const FirstSlide: Story = { args: { current: 1 } };

/** With twelve slides. */
export const ManySlides: Story = { args: { current: 7, total: 12 } };
