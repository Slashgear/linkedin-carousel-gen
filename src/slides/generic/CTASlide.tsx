import type { CSSProperties } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";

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
  logoSize = 64,
  theme = defaultTheme,
  style,
}: CTASlideProps) {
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
    </div>
  );
}
