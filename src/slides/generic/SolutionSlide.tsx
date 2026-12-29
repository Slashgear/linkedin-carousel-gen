import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface SolutionItem {
  /** Title of the card */
  title: string;
  /** Text below the title */
  description?: string;
  /** Emoji or character. None by default */
  icon?: string;
}

export interface SolutionSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** One card per solution: `title`, `description` and `icon` (emoji or character) */
  solutions: SolutionItem[];
  /** Label above the title */
  badge?: string;
  /** One card per row, or two with "grid". "grid" only applies up to 4 solutions */
  layout?: "vertical" | "grid";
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

/** Solutions or features, in rows or in a grid */
export function SolutionSlide({
  title,
  solutions,
  badge,
  layout = "vertical",
  backgroundImage,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: SolutionSlideProps) {
  const isGrid = layout === "grid" && solutions.length <= 4;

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
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: isGrid ? "row" : "column",
          flexWrap: isGrid ? "wrap" : "nowrap",
          gap: theme.spacing.md,
          flex: 1,
          overflow: "hidden",
        }}
      >
        {solutions.map((solution, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              flexDirection: isGrid ? "column" : "row",
              alignItems: isGrid ? "center" : "flex-start",
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              width: isGrid ? "calc(50% - 12px)" : "100%",
              boxSizing: "border-box",
              textAlign: isGrid ? "center" : "left",
            }}
          >
            {solution.icon && (
              <div
                aria-hidden
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 56,
                  height: 56,
                  flexShrink: 0,
                  borderRadius: 28,
                  backgroundColor: theme.colors.accent,
                  marginRight: isGrid ? 0 : theme.spacing.md,
                  marginBottom: isGrid ? theme.spacing.sm : 0,
                  fontSize: 28,
                }}
              >
                {solution.icon}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <span
                style={{
                  fontSize: theme.typography.fontSizeMd,
                  fontWeight: 700,
                }}
              >
                {solution.title}
              </span>
              {solution.description && (
                <span
                  style={{
                    fontSize: theme.typography.fontSizeSm,
                    color: theme.colors.textMuted,
                    marginTop: theme.spacing.sm / 2,
                  }}
                >
                  {solution.description}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </SlideLayout>
  );
}
