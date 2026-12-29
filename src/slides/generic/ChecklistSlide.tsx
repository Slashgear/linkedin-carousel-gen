import type { CSSProperties } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { highlightText } from "../highlight";

export interface ChecklistItem {
  /** Text of the row */
  text: string;
  /** Checked by default. false shows an empty circle and a dimmed text */
  checked?: boolean;
  /** Part of the text to color: only its first occurrence */
  highlight?: string;
}

export interface ChecklistSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title: string;
  /** One row per item: `text`, `checked` (true by default) and `highlight` (part of the text to color) */
  items: ChecklistItem[];
  /** Label above the title */
  badge?: string;
  /** Logo in the top right corner, as a data URL */
  logoUrl?: string;
  /** Height of the logo, in pixels */
  logoSize?: number;
  /** Colors, fonts and spacing */
  theme?: Theme;
  /** Styles added to the slide, which override the ones of the theme */
  style?: CSSProperties;
}

/** List of checked and unchecked items */
export function ChecklistSlide({
  title,
  items,
  badge,
  logoUrl,
  logoSize = 64,
  theme = defaultTheme,
  style,
}: ChecklistSlideProps) {
  const renderText = (item: ChecklistItem) => {
    if (!item.highlight) return <span>{item.text}</span>;
    const idx = item.text.indexOf(item.highlight);
    if (idx === -1) return <span>{item.text}</span>;
    const before = item.text.slice(0, idx);
    const after = item.text.slice(idx + item.highlight.length);
    return (
      <span>
        {before}
        <span style={{ color: theme.colors.accent, fontWeight: 700 }}>{item.highlight}</span>
        {after}
      </span>
    );
  };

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
          flexDirection: "column",
          gap: theme.spacing.sm,
          flex: 1,
          overflow: "hidden",
        }}
      >
        {items.map((item, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.radii.lg,
              padding: "20px 24px",
            }}
          >
            <div
              aria-label={item.checked !== false ? "✓" : "☐"}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                boxSizing: "border-box",
                borderRadius: 20,
                backgroundColor: item.checked !== false ? theme.colors.accent : "transparent",
                border: item.checked !== false ? "none" : `2px solid ${theme.colors.textMuted}`,
                marginRight: theme.spacing.md,
                fontSize: theme.typography.fontSizeSm,
                color: item.checked !== false ? "#000" : theme.colors.textMuted,
              }}
            >
              {item.checked !== false ? "✓" : ""}
            </div>
            <span
              style={{
                fontSize: 28,
                flex: 1,
                textDecoration: item.checked === false ? "none" : "none",
                opacity: item.checked === false ? 0.6 : 1,
              }}
            >
              {renderText(item)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
