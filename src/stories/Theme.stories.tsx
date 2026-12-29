import preview from "../../.storybook/preview";
import { Slide, Badge, Title, Subtitle, StatBox, CheckItem } from "../slides/components";
import {
  darkTheme,
  lightTheme,
  blueTheme,
  greenTheme,
  redTheme,
  purpleTheme,
  orangeTheme,
  type Theme,
} from "../theme";

const ThemeShowcase = ({ theme }: { theme: Theme }) => (
  <Slide theme={theme}>
    <div style={{ display: "flex", marginBottom: 24 }}>
      <Badge theme={theme}>BADGE</Badge>
    </div>
    <Title theme={theme}>{`Theme: ${theme.name}`}</Title>
    <Subtitle theme={theme}>This is a subtitle demonstrating the theme colors</Subtitle>
    <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
      <StatBox theme={theme} value="42" label="Stat" />
      <StatBox theme={theme} value="100%" label="Complete" />
    </div>
    <div style={{ marginTop: 24 }}>
      <CheckItem theme={theme} highlight="highlighted">
        A checklist item with highlighted text
      </CheckItem>
    </div>
  </Slide>
);

const meta = preview.meta({
  title: "Theme/Overview",
  component: ThemeShowcase,
});

export const Dark = meta.story({
  args: { theme: darkTheme },
});

export const Light = meta.story({
  args: { theme: lightTheme },
});

export const Blue = meta.story({
  args: { theme: blueTheme },
});

export const Green = meta.story({
  args: { theme: greenTheme },
});

export const Red = meta.story({
  args: { theme: redTheme },
});

export const Purple = meta.story({
  args: { theme: purpleTheme },
});

export const Orange = meta.story({
  args: { theme: orangeTheme },
});
