import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckItem, Slide } from "../../slides/components";

/**
 * Row with a checkmark.
 *
 * - **Use it** by three to six, one below the other. For a whole slide, `ChecklistSlide` does it for you.
 */
const meta: Meta<typeof CheckItem> = {
  title: "Components/CheckItem",
  component: CheckItem,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CheckItem>;

/** A short sentence. */
export const Default: Story = { args: { children: "Write tests first" } };

/** `highlight` colors the important word. */
export const WithHighlight: Story = { args: { children: "Write tests first", highlight: "tests" } };
