import {
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import type { Theme } from "../theme";
import { defaultTheme } from "../theme";
import { highlightText } from "./highlight";

export { SlideBody } from "./body";

// Legacy colors export for backward compatibility
export const colors = defaultTheme.colors;

/** Container of a slide, which fills it */
export function Slide({
  children,
  style,
  theme = defaultTheme,
}: {
  children: ReactNode;
  style?: CSSProperties;
  theme?: Theme;
}) {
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
        boxSizing: "border-box",
        // Keeps elements with a negative zIndex, like FadedImage, above the background
        position: "relative",
        zIndex: 0,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Colored label */
export function Badge({
  children,
  style,
  theme = defaultTheme,
}: {
  children: ReactNode;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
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
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Title with optional colored passages, between *asterisks* or set with `highlight` */
export function Title({
  children,
  highlight,
  highlightColor,
  style,
  theme = defaultTheme,
}: {
  children: string;
  highlight?: string;
  highlightColor?: string;
  style?: CSSProperties;
  theme?: Theme;
}) {
  const content = highlightText(children, highlightColor ?? theme.colors.accent, highlight);

  return (
    <h1
      style={{
        fontFamily: theme.typography.headingFontFamily,
        fontSize: theme.typography.fontSizeXl,
        fontWeight: 700,
        margin: 0,
        lineHeight: 1.2,
        // Titles with colored passages keep their line breaks
        whiteSpace: content === children ? undefined : "pre-wrap",
        ...style,
      }}
    >
      {content}
    </h1>
  );
}

/** Subtitle/description text */
export function Subtitle({
  children,
  style,
  theme = defaultTheme,
}: {
  children: ReactNode;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <p
      style={{
        fontSize: theme.typography.fontSizeMd,
        color: theme.colors.textMuted,
        margin: 0,
        marginTop: theme.spacing.sm,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

/** Stat box (like "50+ Participants") */
export function StatBox({
  value,
  label,
  style,
  theme = defaultTheme,
}: {
  value: string;
  label: string;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: theme.colors.surface,
        border: `2px solid ${theme.colors.border}`,
        borderRadius: 12,
        padding: "24px 40px",
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: theme.typography.headingFontFamily,
          fontSize: theme.typography.fontSizeLg,
          fontWeight: 700,
          color: theme.colors.accent,
        }}
      >
        {value}
      </span>
      <span style={{ fontSize: theme.typography.fontSizeSm, color: theme.colors.text }}>
        {label}
      </span>
    </div>
  );
}

/** Row with a checkmark */
export function CheckItem({
  children,
  highlight,
  theme = defaultTheme,
}: {
  children: string;
  highlight?: string;
  theme?: Theme;
}) {
  const renderText = () => {
    if (!highlight) return <span>{children}</span>;
    const idx = children.indexOf(highlight);
    if (idx === -1) return <span>{children}</span>;
    const before = children.slice(0, idx);
    const after = children.slice(idx + highlight.length);
    return (
      <span>
        {before}
        <span style={{ color: theme.colors.accent, fontWeight: 700 }}>{highlight}</span>
        {after}
      </span>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 12,
        padding: "20px 32px",
        marginBottom: theme.spacing.sm,
      }}
    >
      <div
        aria-hidden
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: theme.colors.accent,
          marginRight: 20,
          fontSize: theme.typography.fontSizeSm,
        }}
      >
        ✓
      </div>
      <span style={{ fontSize: 28 }}>{renderText()}</span>
    </div>
  );
}

/** Box with a label and a link to display */
export function CTABox({
  title,
  url,
  style,
  theme = defaultTheme,
}: {
  title: string;
  url: string;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: theme.colors.surface,
        border: `2px solid ${theme.colors.border}`,
        borderRadius: theme.radii.lg,
        padding: "32px 48px",
        ...style,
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
        {title}
      </span>
      <span style={{ fontSize: 36, fontWeight: 700 }}>{url}</span>
    </div>
  );
}

/** Progress dots, with a longer one for the current slide */
export function Pagination({
  current,
  total,
  style,
  theme = defaultTheme,
}: {
  /** Position of the slide, starting from 1 */
  current: number;
  total: number;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, ...style }}>
      {Array.from({ length: total }, (_, index) => {
        const isCurrent = index + 1 === current;
        return (
          <div
            key={index}
            style={{
              width: isCurrent ? 36 : 12,
              height: 12,
              borderRadius: 6,
              // Not the border color: it is the accent color in the built-in themes
              backgroundColor: isCurrent ? theme.colors.accent : theme.colors.textMuted,
              opacity: isCurrent ? 1 : 0.4,
            }}
          />
        );
      })}
    </div>
  );
}

export interface FooterProps {
  /** Text next to the logo, such as a handle or a website */
  children?: ReactNode;
  logoUrl?: string;
  /** Height of the logo */
  logoSize?: number;
  /** Position of the slide, starting from 1. Set it with `total` to show the pagination */
  current?: number;
  total?: number;
  /** Hides the footer from screen readers and from the text of the PDF */
  "aria-hidden"?: boolean;
  style?: CSSProperties;
  theme?: Theme;
}

/** Logo and text on the left, pagination on the right, at the bottom of a slide */
export function Footer({
  children,
  logoUrl,
  logoSize = 36,
  current,
  total,
  "aria-hidden": hidden,
  style,
  theme = defaultTheme,
}: FooterProps) {
  return (
    <div
      aria-hidden={hidden}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        // Pushes the footer to the bottom of the slide
        marginTop: "auto",
        paddingTop: theme.spacing.md,
        fontSize: theme.typography.fontSizeSm,
        color: theme.colors.textMuted,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: theme.spacing.sm,
          // Same height without a logo, so that the pagination doesn't move between slides
          minHeight: logoSize,
        }}
      >
        {logoUrl && (
          <img
            src={logoUrl}
            alt=""
            style={{ height: logoSize, width: "auto", objectFit: "contain" }}
          />
        )}
        {children}
      </div>
      {current !== undefined && total !== undefined && (
        <Pagination theme={theme} current={current} total={total} />
      )}
    </div>
  );
}

export interface WithFooterOptions {
  /** Text next to the logo, such as a handle or a website */
  text?: ReactNode;
  /** Logo, as a data URL */
  logoUrl?: string;
  /** Height of the logo, in pixels */
  logoSize?: number;
  /** One dot per slide. Set it to false to hide them */
  pagination?: boolean;
}

/**
 * Add the same footer to all the slides, with their position. It is set as their `footer` prop:
 * the slides that already have this prop, even with `null`, don't change.
 */
export function withFooter<Slide extends ReactNode | { slide: ReactNode; alt: string }>(
  slides: Slide[],
  { text, logoUrl, logoSize, pagination = true }: WithFooterOptions,
): Slide[] {
  let isRead = false;

  function addFooter(slide: ReactNode, index: number): ReactNode {
    if (!isValidElement(slide) || typeof slide.type === "string") return slide;
    const { props } = slide as ReactElement<{ footer?: ReactNode; theme?: Theme }>;
    if (props.footer !== undefined) return slide;

    const footer = (
      <Footer
        // Screen readers would repeat it on every slide
        aria-hidden={isRead}
        logoUrl={logoUrl}
        logoSize={logoSize}
        theme={props.theme}
        {...(pagination && { current: index + 1, total: slides.length })}
      >
        {text}
      </Footer>
    );
    isRead = true;
    return cloneElement(slide as ReactElement<{ footer?: ReactNode }>, { footer });
  }

  return slides.map((slide, index) => {
    const isDescribed = typeof slide === "object" && slide !== null && "slide" in slide;
    return (
      isDescribed
        ? { ...slide, slide: addFooter(slide.slide, index) }
        : addFooter(slide as ReactNode, index)
    ) as Slide;
  });
}

/** Icon, title and description */
export function IconRow({
  icon,
  iconUrl,
  iconSize = 72,
  title,
  description,
  divider = true,
  style,
  theme = defaultTheme,
}: {
  /** Emoji or character */
  icon?: string;
  /** Image, used instead of `icon` */
  iconUrl?: string;
  iconSize?: number;
  title: string;
  description?: string;
  /** Line below the row. Set it to false on the last one */
  divider?: boolean;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: theme.spacing.lg,
        padding: `${theme.spacing.md}px 0`,
        borderBottom: divider ? `2px solid ${theme.colors.border}` : undefined,
        ...style,
      }}
    >
      {iconUrl ? (
        <img
          src={iconUrl}
          alt=""
          style={{ width: iconSize, height: iconSize, flexShrink: 0, objectFit: "contain" }}
        />
      ) : (
        icon && (
          <div
            aria-hidden
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: iconSize,
              height: iconSize,
              flexShrink: 0,
              fontSize: iconSize * 0.75,
              lineHeight: 1,
              color: theme.colors.accent,
            }}
          >
            {icon}
          </div>
        )
      )}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <span
          style={{
            fontFamily: theme.typography.headingFontFamily,
            fontSize: theme.typography.fontSizeMd,
            fontWeight: 700,
          }}
        >
          {title}
        </span>
        {description && (
          <span
            style={{
              fontSize: theme.typography.fontSizeSm,
              color: theme.colors.textMuted,
              lineHeight: 1.35,
              marginTop: theme.spacing.sm / 2,
            }}
          >
            {description}
          </span>
        )}
      </div>
    </div>
  );
}

/** Highlighted value with its text, for key figures or dates */
export function KeyValueRow({
  value,
  label,
  divider = true,
  valueStyle,
  style,
  theme = defaultTheme,
}: {
  value: string;
  label: string;
  /** Line below the row. Set it to false on the last one */
  divider?: boolean;
  /** Style of the value. Set the same width on all the rows to align their labels */
  valueStyle?: CSSProperties;
  style?: CSSProperties;
  theme?: Theme;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: theme.spacing.lg,
        padding: `${theme.spacing.md}px 0`,
        borderBottom: divider ? `2px solid ${theme.colors.border}` : undefined,
        ...style,
      }}
    >
      <span
        style={{
          width: 240,
          flexShrink: 0,
          fontFamily: theme.typography.headingFontFamily,
          fontSize: theme.typography.fontSizeLg,
          fontWeight: 700,
          color: theme.colors.accent,
          ...valueStyle,
        }}
      >
        {value}
      </span>
      <span style={{ flex: 1, fontSize: theme.typography.fontSizeMd }}>{label}</span>
    </div>
  );
}

/** Image behind the content of a Slide, which fades into its background */
export function FadedImage({
  imageUrl,
  height = "100%",
  fadeStart = 40,
  style,
}: {
  imageUrl: string;
  /** Height of the image, from the top of the slide */
  height?: CSSProperties["height"];
  /** Where the image starts to fade, in % of its height. 100 disables the fade */
  fadeStart?: number;
  style?: CSSProperties;
}) {
  return (
    <img
      src={imageUrl}
      alt=""
      style={{
        position: "absolute",
        zIndex: -1,
        top: 0,
        left: 0,
        width: "100%",
        height,
        objectFit: "cover",
        maskImage:
          fadeStart < 100
            ? `linear-gradient(to bottom, black ${fadeStart}%, transparent)`
            : undefined,
        ...style,
      }}
    />
  );
}
