import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { SlideLayout } from "../layout";

export interface QuoteSlideProps {
  /** Text of the quote */
  quote: string;
  /** Name of the author */
  author: string;
  /** Job or company of the author */
  role?: string;
  /** Photo of the author, as a data URL */
  avatarUrl?: string;
  /** Label at the top */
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

/** Quote with its author */
export function QuoteSlide({
  quote,
  author,
  role,
  avatarUrl,
  badge,
  backgroundImage,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: QuoteSlideProps) {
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
          justifyContent: "center",
          flex: 1,
        }}
      >
        <div
          aria-hidden
          style={{
            display: "flex",
            fontSize: 80,
            color: theme.colors.accent,
            marginBottom: theme.spacing.md,
            lineHeight: 0.5,
          }}
        >
          "
        </div>
        <p
          style={{
            fontSize: theme.typography.fontSizeLg,
            fontWeight: 500,
            margin: 0,
            marginBottom: theme.spacing.xl,
            lineHeight: 1.4,
            fontStyle: "italic",
          }}
        >
          {quote}
        </p>
        <div style={{ display: "flex", alignItems: "center" }}>
          {avatarUrl && (
            <img
              src={avatarUrl}
              alt=""
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                marginRight: theme.spacing.md,
                objectFit: "cover",
              }}
            />
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: theme.typography.fontSizeMd, fontWeight: 700 }}>{author}</span>
            {role && (
              <span
                style={{ fontSize: theme.typography.fontSizeSm, color: theme.colors.textMuted }}
              >
                {role}
              </span>
            )}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
