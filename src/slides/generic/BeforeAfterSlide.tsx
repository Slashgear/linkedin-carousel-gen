import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface BeforeAfterSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title?: string;
  /** First image, as a data URL */
  beforeUrl: string;
  /** Second image, as a data URL */
  afterUrl: string;
  /** Label of the first image */
  beforeLabel?: string;
  /** Label of the second image */
  afterLabel?: string;
  /** Description of the first image, for screen readers */
  beforeAlt?: string;
  /** Description of the second image, for screen readers */
  afterAlt?: string;
  /** "row" (side by side) or "column" (one above the other, for wide images such as screenshots) */
  layout?: "row" | "column";
  /** "cover" fills the frames and crops the edges, "contain" shows the whole images */
  fit?: "cover" | "contain";
  /** Part of the images to keep with "cover", such as "top" or "20% 50%" */
  imagePosition?: string;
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

/** Two images to compare, such as a photo or a screenshot before and after a change */
export function BeforeAfterSlide({
  title,
  beforeUrl,
  afterUrl,
  beforeLabel = "Before",
  afterLabel = "After",
  beforeAlt = "",
  afterAlt = "",
  layout = "row",
  fit = "cover",
  imagePosition = "center",
  badge,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: BeforeAfterSlideProps) {
  const { colors, spacing, typography, radii } = theme;
  const images = [
    { url: beforeUrl, label: beforeLabel, alt: beforeAlt, isAfter: false },
    { url: afterUrl, label: afterLabel, alt: afterAlt, isAfter: true },
  ];

  return (
    <SlideLayout
      badge={badge}
      logoUrl={logoUrl}
      logoSize={logoSize}
      footer={footer}
      theme={theme}
      style={style}
    >
      {title && (
        <h1
          style={{
            fontFamily: typography.headingFontFamily,
            fontSize: typography.fontSizeXl,
            fontWeight: 700,
            margin: 0,
            marginBottom: spacing.lg,
            lineHeight: 1.2,
          }}
        >
          {highlightText(title, colors.accent)}
        </h1>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: layout === "column" ? "column" : "row",
          gap: spacing.md,
          flex: 1,
          minHeight: 0,
        }}
      >
        {images.map(({ url, label, alt, isAfter }) => (
          <div
            key={label}
            style={{
              display: "flex",
              position: "relative",
              flex: 1,
              minHeight: 200,
              backgroundColor: colors.surface,
              borderRadius: radii.lg,
              border: `4px solid ${isAfter ? colors.accent : colors.surface}`,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                zIndex: 1,
                top: spacing.sm,
                left: spacing.sm,
                padding: "10px 20px",
                borderRadius: radii.md,
                fontSize: typography.fontSizeSm,
                fontWeight: 700,
                color: isAfter ? "#000" : colors.text,
                backgroundColor: isAfter ? colors.accent : colors.background,
              }}
            >
              {label}
            </span>
            <img
              src={url}
              alt={alt}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: fit,
                objectPosition: imagePosition,
              }}
            />
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
