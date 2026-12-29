import preview from "../../../.storybook/preview";
import { Slide, Subtitle, Title } from "../../slides/components";

/**
 * Secondary text, dimmer and smaller than the title.
 *
 * - **Use it** below a `Title`, to add one sentence of context.
 */
const meta = preview.meta({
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
});

/** One line below the title. */
export const Default = meta.story({ args: { children: "Simple habits for developers" } });
