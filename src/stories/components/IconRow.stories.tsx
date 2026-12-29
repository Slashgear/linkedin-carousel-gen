import preview from "../../../.storybook/preview";
import { IconRow, Slide, Title } from "../../slides/components";

/**
 * Icon with a title and a description.
 *
 * - **Use it** by three or four, to present topics or values. For simple sentences, prefer `CheckItem`.
 * - **Icons:** square images in the same style, or emojis. SVGs stay sharp.
 */
const meta = preview.meta({
  title: "Components/IconRow",
  component: IconRow,
  args: { title: "Accessible", description: "Everyone can take part in the event" },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
});

/** `iconUrl` shows an image. */
export const WithImage = meta.story({ args: { iconUrl: "avatar.svg" } });

/** `icon` shows an emoji or a character, in the accent color. */
export const WithCharacter = meta.story({ args: { icon: "★" } });

/** `iconSize` changes the size of the icon. */
export const LargeIcon = meta.story({ args: { iconUrl: "avatar.svg", iconSize: 120 } });

/** Several rows make a whole slide. The last one has no line. */
export const List = meta.story({
  render: ({ theme }) => (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Title theme={theme} style={{ marginBottom: 24 }}>
        {"What *matters* to us"}
      </Title>
      <IconRow
        theme={theme}
        iconUrl="avatar.svg"
        title="Accessible"
        description="Everyone can take part in the event"
      />
      <IconRow
        theme={theme}
        iconUrl="photo.svg"
        title="Open"
        description="Talks are recorded, then published online for free a few weeks later"
      />
      <IconRow
        theme={theme}
        iconUrl="logo.svg"
        title="Independent"
        description="Run by volunteers"
        divider={false}
      />
    </div>
  ),
});
