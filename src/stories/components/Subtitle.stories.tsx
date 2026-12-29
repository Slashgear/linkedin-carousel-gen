import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slide, Subtitle, Title } from "../../slides/components";

/**
 * Secondary text, dimmer and smaller than the title.
 *
 * - **Use it** below a `Title`, to add one sentence of context.
 */
const meta: Meta<typeof Subtitle> = {
  title: "Components/Subtitle",
  component: Subtitle,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Title theme={args.theme}>Boost your productivity</Title>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Subtitle>;

/** One line below the title. */
export const Default: Story = { args: { children: "Simple habits for developers" } };
