import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface StatItem {
  /** Figure, such as "50+" */
  value: string;
  /** Text below the figure */
  label: string;
}

export interface StatsSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title?: string;
  /** One card per figure: `value` and `label` */
  stats: StatItem[];
  /** Label above the title */
  badge?: string;
  /** Cards side by side, or two per row with "grid". "grid" always applies from 4 figures */
  layout?: "row" | "grid";
  /** Image behind the slide, as a data URL */
  backgroundImage?: string;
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

/** Key figures, side by side or in a grid */
export function StatsSlide({
  title,
  stats,
  badge,
  layout = "row",
  backgroundImage,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: StatsSlideProps) {
  const isGrid = layout === "grid" || stats.length > 3;

  return (
    <SlideLayout
      badge={badge}
      backgroundImage={backgroundImage}
      logoUrl={logoUrl}
      logoSize={logoSize}
      footer={footer}
      theme={theme}
      style={style}
    >
      {title && (
        <h1
          style={{
            fontFamily: theme.typography.headingFontFamily,
            fontSize: theme.typography.fontSizeXl,
            fontWeight: 700,
            margin: 0,
            marginBottom: theme.spacing.xl,
            lineHeight: 1.2,
          }}
        >
          {highlightText(title, theme.colors.accent)}
        </h1>
      )}
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "row",
          flexWrap: isGrid ? "wrap" : "nowrap",
          gap: theme.spacing.md,
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {stats.map((stat, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.border}`,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.lg,
              width: isGrid ? "calc(50% - 12px)" : "auto",
              boxSizing: "border-box",
              flex: isGrid ? "none" : 1,
              minWidth: isGrid ? "auto" : 200,
            }}
          >
            <span
              style={{
                fontFamily: theme.typography.headingFontFamily,
                fontSize: theme.typography.fontSizeXl,
                fontWeight: 700,
                color: theme.colors.accent,
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontSize: theme.typography.fontSizeSm,
                color: theme.colors.text,
                marginTop: theme.spacing.sm / 2,
                textAlign: "center",
              }}
            >
              {stat.label}
            </span>
          </li>
        ))}
      </ul>
    </SlideLayout>
  );
}
