import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slide, Title } from "../../slides/components";

/**
 * Main heading of a slide.
 *
 * - **Use it** once per slide. Color one to three words, not whole sentences.
 * - **Length:** about 28 characters fit on a line.
 */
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

/** Without color. */
export const Plain: Story = {
  args: { children: "Boost your productivity" },
};

/** `highlight` colors one passage, even in the middle of a word. */
export const WithHighlight: Story = {
  args: { children: "Boost your productivity with small daily habits", highlight: "productivity" },
};

/** Passages between asterisks are colored. */
export const WithSeveralHighlights: Story = {
  args: { children: "Boost your *productivity* with small *daily habits*" },
};

/** `highlightColor` replaces the accent color of the theme. */
export const WithHighlightColor: Story = {
  args: { children: "A second color for *some titles*", highlightColor: "#7dd3fc" },
};
