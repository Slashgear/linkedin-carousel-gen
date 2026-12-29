import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { Badge, FadedImage, Slide, Title } from "../../slides/components";
import type { Theme } from "../../theme";

const meta: Meta<ComponentProps<typeof FadedImage> & { theme?: Theme }> = {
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
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TopHalf: Story = { args: { height: "60%" } };

export const WithoutFade: Story = { args: { height: "60%", fadeStart: 100 } };
