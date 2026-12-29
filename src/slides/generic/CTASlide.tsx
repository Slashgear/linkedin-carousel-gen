import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface CTASlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** Text below the title */
  subtitle?: string;
  /** Text above the link */
  ctaLabel: string;
  /** Link to display. It is not clickable in the PDF */
  ctaUrl: string;
  /** Large emoji or character above the title */
  icon?: string;
  /** Label above the title */
  badge?: string;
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

/** Last slide, which tells people what to do next */
export function CTASlide({
  title,
  subtitle,
  ctaLabel,
  ctaUrl,
  icon,
  badge,
  backgroundImage,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: CTASlideProps) {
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
      {/* Content centered */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flex: 1,
        }}
      >
        {icon && (
          <div
            aria-hidden
            style={{
              display: "flex",
              fontSize: 120,
              color: theme.colors.accent,
              marginBottom: theme.spacing.lg,
            }}
          >
            {icon}
          </div>
        )}
        <h1
          style={{
            fontFamily: theme.typography.headingFontFamily,
            fontSize: theme.typography.fontSizeXl,
            fontWeight: 700,
            margin: 0,
            marginBottom: theme.spacing.sm,
            lineHeight: 1.2,
            textAlign: "center",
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
              marginBottom: theme.spacing.xl,
              textAlign: "center",
            }}
          >
            {subtitle}
          </p>
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: theme.colors.surface,
            border: `2px solid ${theme.colors.border}`,
            borderRadius: theme.radii.lg,
            padding: "32px 48px",
          }}
        >
          <span
            style={{
              fontSize: theme.typography.fontSizeSm,
              color: theme.colors.accent,
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: theme.spacing.sm,
            }}
          >
            {ctaLabel}
          </span>
          <span style={{ fontSize: 36, fontWeight: 700 }}>{ctaUrl}</span>
        </div>
      </div>
    </SlideLayout>
  );
}
