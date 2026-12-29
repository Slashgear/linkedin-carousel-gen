import type { CSSProperties } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";

export interface ComparisonItem {
  /** Text of the row */
  text: string;
}

export interface ComparisonSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title?: string;
  /** Title of the left column */
  leftTitle: string;
  /** Title of the right column */
  rightTitle: string;
  /** Rows of the left column: `text` */
  leftItems: ComparisonItem[];
  /** Rows of the right column: `text` */
  rightItems: ComparisonItem[];
  /** Label above the title */
  badge?: string;
  /** "before-after" dims the left column and adds ✗ and ✓. "vs" treats both sides alike, with "VS" between them */
  mode?: "before-after" | "vs";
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

/** Two columns to compare, such as before and after */
export function ComparisonSlide({
  title,
  leftTitle,
  rightTitle,
  leftItems,
  rightItems,
  badge,
  mode = "before-after",
  backgroundImage,
  logoUrl,
  logoSize = 64,
  theme = defaultTheme,
  style,
}: ComparisonSlideProps) {
  const leftColor = mode === "before-after" ? theme.colors.textMuted : theme.colors.text;
  const rightColor = theme.colors.accent;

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
        padding: theme.spacing.slidePadding,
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
      {title && (
        <h1
          style={{
            fontFamily: theme.typography.headingFontFamily,
            fontSize: theme.typography.fontSizeXl,
            fontWeight: 700,
            margin: 0,
            marginBottom: theme.spacing.lg,
            lineHeight: 1.2,
          }}
        >
          {highlightText(title, theme.colors.accent)}
        </h1>
      )}
      <div
        style={{
          display: "flex",
          gap: theme.spacing.md,
          flex: 1,
          overflow: "hidden",
        }}
      >
        {/* Left column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.lg,
            padding: theme.spacing.md,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: theme.spacing.md,
              padding: theme.spacing.sm,
              borderBottom: `2px solid ${leftColor}`,
            }}
          >
            <span
              role="heading"
              aria-level={2}
              style={{ fontSize: theme.typography.fontSizeMd, fontWeight: 700, color: leftColor }}
            >
              {leftTitle}
            </span>
          </div>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: theme.spacing.sm,
            }}
          >
            {leftItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: theme.spacing.sm,
                }}
              >
                <span
                  aria-hidden
                  style={{
                    marginRight: theme.spacing.sm,
                    color: leftColor,
                    fontSize: 20,
                  }}
                >
                  {mode === "before-after" ? "✗" : "•"}
                </span>
                <span style={{ fontSize: theme.typography.fontSizeSm }}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* VS divider */}
        {mode === "vs" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 60,
            }}
          >
            <span
              style={{
                fontSize: theme.typography.fontSizeMd,
                fontWeight: 700,
                color: theme.colors.accent,
              }}
            >
              VS
            </span>
          </div>
        )}

        {/* Right column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.lg,
            padding: theme.spacing.md,
            border: `2px solid ${theme.colors.accent}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: theme.spacing.md,
              padding: theme.spacing.sm,
              borderBottom: `2px solid ${rightColor}`,
            }}
          >
            <span
              role="heading"
              aria-level={2}
              style={{ fontSize: theme.typography.fontSizeMd, fontWeight: 700, color: rightColor }}
            >
              {rightTitle}
            </span>
          </div>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: theme.spacing.sm,
            }}
          >
            {rightItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: theme.spacing.sm,
                }}
              >
                <span
                  aria-hidden
                  style={{
                    marginRight: theme.spacing.sm,
                    color: rightColor,
                    fontSize: 20,
                  }}
                >
                  {mode === "before-after" ? "✓" : "•"}
                </span>
                <span style={{ fontSize: theme.typography.fontSizeSm }}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
