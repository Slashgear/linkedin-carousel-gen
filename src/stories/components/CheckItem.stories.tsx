import preview from "../../../.storybook/preview";
import { CheckItem, Slide } from "../../slides/components";

/**
 * Row with a checkmark.
 *
 * - **Use it** by three to six, one below the other. For a whole slide, `ChecklistSlide` does it for you.
 */
const meta = preview.meta({
  title: "Components/CheckItem",
  component: CheckItem,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
});

/** A short sentence. */
export const Default = meta.story({ args: { children: "Write tests first" } });

/** `highlight` colors the important word. */
export const WithHighlight = meta.story({
  args: { children: "Write tests first", highlight: "tests" },
});
