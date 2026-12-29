import type { CSSProperties } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";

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
  logoSize = 64,
  theme = defaultTheme,
  style,
}: SolutionSlideProps) {
  const isGrid = layout === "grid" && solutions.length <= 4;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        fontFamily: theme.typography.fontFamily,
        paddingTop: theme.spacing.slidePadding,
        paddingBottom: theme.spacing.slidePadding,
        paddingLeft: theme.spacing.slidePadding,
        paddingRight: 0,
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        ...style,
      }}
    >
      {/* Header with badge and logo */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: theme.spacing.lg,
          paddingRight: theme.spacing.slidePadding,
        }}
      >
        {badge ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: theme.colors.accent,
              color: "#000",
              padding: "12px 24px",
              borderRadius: theme.radii.md,
              fontWeight: 700,
              fontSize: theme.typography.fontSizeSm,
            }}
          >
            {badge}
          </div>
        ) : (
          <div />
        )}
        {logoUrl && (
          <img
            src={logoUrl}
            alt=""
            style={{ height: logoSize, width: "auto", objectFit: "contain" }}
          />
        )}
      </div>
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
    </div>
  );
}
