import preview from "../../../.storybook/preview";
import type { ComponentProps } from "react";
import { Badge, FadedImage, Slide, Title } from "../../slides/components";
import type { Theme } from "../../theme";

/**
 * Photo that fades into the background of the slide.
 *
 * - **Use it** for a cover with a photo, with the text below or at the bottom.
 * - **Image:** at least 1080px wide. Its sides are cropped if it is wider than its frame.
 */
const meta = preview.type<{ args: ComponentProps<typeof FadedImage> & { theme?: Theme } }>().meta({
  title: "Components/FadedImage",
  component: FadedImage,
  args: { imageUrl: "photo.svg" },
  argTypes: { fadeStart: { control: { type: "range", min: 0, max: 100 } } },
  render: ({ theme, ...args }) => (
    <Slide theme={theme} style={{ justifyContent: "flex-end" }}>
      <FadedImage {...args} />
      <div style={{ display: "flex", marginBottom: 32 }}>
        <Badge theme={theme}>MEETUP</Badge>
      </div>
      <Title theme={theme}>{"A photo that fades into the *background*"}</Title>
    </Slide>
  ),
});

/** On the whole slide, behind the text. */
export const Default = meta.story();

/** `height` limits the image to the top of the slide. */
export const TopHalf = meta.story({ args: { height: "60%" } });

/** `fadeStart={100}` keeps a sharp edge. */
export const WithoutFade = meta.story({ args: { height: "60%", fadeStart: 100 } });
