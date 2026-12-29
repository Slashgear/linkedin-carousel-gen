import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slide, Title } from "../../slides/components";

const meta: Meta<typeof Title> = {
  title: "Components/Title",
  component: Title,
  argTypes: { highlightColor: { control: "color" } },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Title>;

export const Plain: Story = {
  args: { children: "Boost your productivity" },
};

export const WithHighlight: Story = {
  args: { children: "Boost your productivity with small daily habits", highlight: "productivity" },
};

export const WithSeveralHighlights: Story = {
  args: { children: "Boost your *productivity* with small *daily habits*" },
};

export const WithHighlightColor: Story = {
  args: { children: "A second color for *some titles*", highlightColor: "#7dd3fc" },
};
