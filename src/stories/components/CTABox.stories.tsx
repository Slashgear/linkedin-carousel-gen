import preview from "../../../.storybook/preview";
import { CTABox, Slide } from "../../slides/components";

/**
 * Box with an action and its link.
 *
 * - **Use it** on the last slide. The link is not clickable in the PDF: put it in the text of the post too.
 */
const meta = preview.meta({
  title: "Components/CTABox",
  component: CTABox,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
});

/** An action and a short link. */
export const Default = meta.story({ args: { title: "Learn more", url: "example.com" } });
