import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface ChartItem {
  /** Name of the bar */
  label: string;
  /** Length of the bar. It can't be negative */
  value: number;
  /** Text of the value, such as "1.2M". By default, the value and the `unit` */
  valueLabel?: string;
  /** Bring this bar out. The others become gray */
  highlighted?: boolean;
}

export interface ChartSlideProps {
  /** Title: what the chart shows. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** One bar per item, in this order */
  items: ChartItem[];
  /** "bars" (horizontal, for names) or "columns" (vertical, for dates) */
  layout?: "bars" | "columns";
  /** Text after the values, such as "%" or " s" */
  unit?: string;
  /** Text below the chart, such as the source of the figures */
  source?: string;
  /** Label above the title */
  badge?: string;
  /** Logo in the top right corner, as a data URL */
  logoUrl?: string;
  /** Height of the logo, in pixels */
  logoSize?: number;
  /** Bottom of the slide, usually a `Footer`. `withFooter` adds one to all the slides */
  footer?: ReactNode;
  /** Colors, fonts and spacing */
  theme?: Theme;
  /** Styles added to the slide, which override the ones of the theme */
  style?: CSSProperties;
}

const BAR = 40;
const COLUMN = 96;

/** Simple bar chart, to compare a few values */
export function ChartSlide({
  title,
  items,
  layout = "bars",
  unit = "",
  source,
  badge,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: ChartSlideProps) {
  const { colors, spacing, typography } = theme;
  const invalid = items.find(({ value }) => !(value >= 0 && value < Infinity));
  if (invalid) {
    throw new RangeError(`The value of "${invalid.label}" must be 0 or more, got ${invalid.value}`);
  }

  const max = Math.max(...items.map(({ value }) => value)) || 1;
  const hasHighlight = items.some(({ highlighted }) => highlighted);
  const isColumns = layout === "columns";

  const bars = items.map(({ label, value, valueLabel, highlighted }) => ({
    label,
    size: `${(value / max) * 100}%`,
    text: valueLabel ?? `${value}${unit}`,
    // The muted color is not always less visible than the accent
    fill:
      hasHighlight && !highlighted
        ? { backgroundColor: colors.text, opacity: 0.4 }
        : { backgroundColor: colors.accent },
    fontWeight: hasHighlight && !highlighted ? 400 : 700,
  }));

  return (
    <SlideLayout
      badge={badge}
      logoUrl={logoUrl}
      logoSize={logoSize}
      footer={footer}
      theme={theme}
      style={style}
    >
      <h1
        style={{
          fontFamily: typography.headingFontFamily,
          fontSize: typography.fontSizeXl,
          fontWeight: 700,
          margin: 0,
          marginBottom: spacing.xl,
          lineHeight: 1.2,
        }}
      >
        {highlightText(title, colors.accent)}
      </h1>
      {isColumns ? (
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            justifyContent: "center",
            flex: 1,
            minHeight: 360,
          }}
        >
          {bars.map(({ label, size, text, fill, fontWeight }, index) => (
            <li
              key={index}
              style={{ display: "flex", flexDirection: "column", flex: 1, alignItems: "center" }}
            >
              <span
                style={{
                  display: "flex",
                  justifyContent: "center",
                  order: 2,
                  width: "100%",
                  paddingTop: spacing.sm,
                  fontSize: typography.fontSizeSm,
                  color: colors.textMuted,
                  textAlign: "center",
                }}
              >
                {label}
              </span>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  flex: 1,
                  width: "100%",
                  // Place for the value of the highest column
                  paddingTop: typography.fontSizeMd * 1.6,
                  borderBottom: `2px solid ${colors.textMuted}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    position: "relative",
                    width: "80%",
                    maxWidth: COLUMN,
                    height: size,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      borderRadius: "4px 4px 0 0",
                      ...fill,
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "100%",
                      paddingBottom: spacing.sm / 2,
                      fontSize: typography.fontSizeMd,
                      fontWeight,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {text}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: spacing.lg,
            flex: 1,
          }}
        >
          {bars.map(({ label, size, text, fill, fontWeight }, index) => (
            <li key={index} style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: spacing.md,
                  marginBottom: spacing.sm / 2,
                  fontSize: typography.fontSizeMd,
                  fontWeight,
                }}
              >
                <span style={{ flex: 1 }}>{label}</span>
                <span style={{ flexShrink: 0 }}>{text}</span>
              </div>
              <div
                style={{
                  width: size,
                  height: BAR,
                  ...fill,
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </li>
          ))}
        </ul>
      )}
      {source && (
        <p
          style={{
            fontSize: typography.fontSizeSm,
            color: colors.textMuted,
            margin: 0,
            marginTop: spacing.lg,
          }}
        >
          {source}
        </p>
      )}
    </SlideLayout>
  );
}
