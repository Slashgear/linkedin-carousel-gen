import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, Slide } from "../../slides/components";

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

export const Default: Story = {};

export const FirstSlide: Story = { args: { current: 1 } };

export const ManySlides: Story = { args: { current: 7, total: 12 } };
