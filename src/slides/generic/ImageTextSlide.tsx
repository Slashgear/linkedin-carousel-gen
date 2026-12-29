import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { bandColor } from "../band";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface ImageTextSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** Text below the title */
  subtitle?: string;
  /** Image that fills the slide, as a data URL */
  imageUrl: string;
  /** Label above the title */
  badge?: string;
  /** Vertical position of the text */
  position?: "top" | "center" | "bottom";
  /** Band behind the text, dark or light depending on the theme */
  overlay?: boolean;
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

/** Image that fills the slide, with a text over it */
export function ImageTextSlide({
  title,
  subtitle,
  imageUrl,
  badge,
  position = "bottom",
  overlay = true,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: ImageTextSlideProps) {
  const justifyContent =
    position === "top" ? "flex-start" : position === "center" ? "center" : "flex-end";

  return (
    <SlideLayout
      badge={badge}
      backgroundImage={imageUrl}
      logoUrl={logoUrl}
      logoSize={logoSize}
      footer={footer}
      theme={theme}
      style={style}
    >
      {/* Content wrapper with position */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent,
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: overlay ? bandColor(theme) : "transparent",
            padding: theme.spacing.lg,
            borderLeft: `4px solid ${theme.colors.accent}`,
          }}
        >
          <h1
            style={{
              fontFamily: theme.typography.headingFontFamily,
              fontSize: theme.typography.fontSizeXl,
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {highlightText(title, theme.colors.accent)}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: theme.typography.fontSizeMd,
                color: theme.colors.textMuted,
                margin: 0,
                marginTop: theme.spacing.sm,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </SlideLayout>
  );
}
