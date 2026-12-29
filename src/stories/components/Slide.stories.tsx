import preview from "../../../.storybook/preview";
import { Badge, Footer, Slide, Subtitle, Title } from "../../slides/components";

/**
 * Base of every custom slide: it sets the size, the background and the margins.
 *
 * - **Use it** when no ready-made slide fits, with the other components inside.
 * - **Layout:** the content goes from top to bottom. Change it with `style`, like any flex container.
 */
const meta = preview.meta({
  title: "Components/Slide",
  component: Slide,
  // Each story sets its content in `render`
  args: { children: null },
});

/** A title at the top and a footer at the bottom. */
export const Default = meta.story({
  render: ({ theme }) => (
    <Slide theme={theme}>
      <Title theme={theme}>{"Start from an *empty* slide"}</Title>
      <Subtitle theme={theme}>Then add the components you need</Subtitle>
      <Footer theme={theme} current={1} total={5}>
        example.com
      </Footer>
    </Slide>
  ),
});

/** `style` centers the content. */
export const Centered = meta.story({
  render: ({ theme }) => (
    <Slide theme={theme} style={{ alignItems: "center", justifyContent: "center" }}>
      <Badge theme={theme}>MAY 12</Badge>
      <Title theme={theme} style={{ marginTop: 32 }}>
        See you there
      </Title>
    </Slide>
  ),
});
