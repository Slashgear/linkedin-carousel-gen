import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { bandColor } from "../band";
import { Badge } from "../components";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface CoverSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** Text below the title */
  subtitle?: string;
  /** Label above the title */
  badge?: string;
  /** Text of the title to color: only its first occurrence. Replaces the asterisks */
  highlight?: string;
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

/** Opening slide, with a big title */
export function CoverSlide({
  title,
  subtitle,
  badge,
  highlight,
  backgroundImage,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: CoverSlideProps) {
  return (
    <SlideLayout
      backgroundImage={backgroundImage}
      logoUrl={logoUrl}
      logoSize={logoSize}
      footer={footer}
      theme={theme}
      style={style}
    >
      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {badge && (
        <div style={{ display: "flex", marginBottom: theme.spacing.xl }}>
          <Badge theme={theme}>{badge}</Badge>
        </div>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: bandColor(theme),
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
          {highlightText(title, theme.colors.accent, highlight)}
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
    </SlideLayout>
  );
}
