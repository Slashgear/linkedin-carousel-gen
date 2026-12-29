import preview from "../../../.storybook/preview";
import { KeyValueRow, Slide, Title } from "../../slides/components";

/**
 * Key figure or date, with its text on the same line.
 *
 * - **Use it** by two to five, for a schedule or for figures that need a few words. For a figure alone, prefer `StatBox`.
 * - **Length:** with the default width, about nine characters fit in the value.
 */
const meta = preview.meta({
  title: "Components/KeyValueRow",
  component: KeyValueRow,
  args: { value: "50+", label: "Participants" },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
});

/** A figure and its text. */
export const Default = meta.story();

/** `valueStyle` changes the size and the width of the value. */
export const LargeValue = meta.story({
  args: { valueStyle: { width: 300, fontSize: 104 } },
});

/** Several rows make a schedule. The last one has no line. */
export const Schedule = meta.story({
  render: ({ theme }) => (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Title theme={theme} style={{ marginBottom: 24 }}>
        {"Save the *dates*"}
      </Title>
      <KeyValueRow theme={theme} value="March 3" label="Tickets on sale" />
      <KeyValueRow theme={theme} value="April 10" label="Program published" />
      <KeyValueRow theme={theme} value="May 12" label="Conference day" divider={false} />
    </div>
  ),
});
