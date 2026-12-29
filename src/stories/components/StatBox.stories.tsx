import preview from "../../../.storybook/preview";
import { Slide, StatBox } from "../../slides/components";

/**
 * Key figure in a box.
 *
 * - **Use it** by two or three, side by side. For figures with a sentence, prefer `KeyValueRow`.
 */
const meta = preview.meta({
  title: "Components/StatBox",
  component: StatBox,
  args: { value: "50+", label: "Participants" },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 24 }}>
          <Story />
        </div>
      </Slide>
    ),
  ],
});

/** A figure and its label. */
export const Default = meta.story();

/** Several boxes in a flex container. */
export const SideBySide = meta.story({
  render: ({ theme }) => (
    <>
      <StatBox theme={theme} value="50+" label="Participants" />
      <StatBox theme={theme} value="12" label="Meetups a year" />
    </>
  ),
});
