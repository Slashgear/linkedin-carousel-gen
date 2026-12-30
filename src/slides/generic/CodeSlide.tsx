import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../../theme";
import { defaultTheme } from "../../theme";
import { readCode, type CodePartType } from "../code";
import { highlightText } from "../highlight";
import { SlideLayout } from "../layout";

export interface CodeSlideProps {
  /** Title. Put passages between asterisks to color them: `a *word*` */
  title?: string;
  /** Code to show. Its spaces and line breaks are kept */
  code: string;
  /** Name of the file or of the language, above the code */
  fileName?: string;
  /** Numbers of the lines to bring out, starting from 1 */
  highlightedLines?: number[];
  /** Number of each line */
  lineNumbers?: boolean;
  /** Text below the code */
  caption?: string;
  /** Size of the code, in pixels. By default, the longest line fits, from 20 to 34 pixels */
  codeSize?: number;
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

const SLIDE_WIDTH = 1080;
const MARKER = 6;
// Width of a character of JetBrains Mono, for a size of 1
const CHARACTER = 0.6;

/** Code with colors, in a window */
export function CodeSlide({
  title,
  code,
  fileName,
  highlightedLines = [],
  lineNumbers = false,
  caption,
  codeSize,
  badge,
  logoUrl,
  logoSize,
  footer,
  theme = defaultTheme,
  style,
}: CodeSlideProps) {
  const { colors, spacing, typography, radii } = theme;
  const lines = readCode(code);
  const numberLength = lineNumbers ? String(lines.length).length + 2 : 0;
  const lengths = lines.map((line) => line.reduce((sum, { text }) => sum + text.length, 0));
  const width = SLIDE_WIDTH - 2 * (spacing.slidePadding + spacing.lg + MARKER);
  const fittingSize = Math.floor(width / (Math.max(...lengths, 1) + numberLength) / CHARACTER);
  const fontSize = codeSize ?? Math.min(Math.max(fittingSize, 20), 34);

  const partStyles: Record<CodePartType, CSSProperties> = {
    text: {},
    keyword: { color: colors.accent, fontWeight: 700 },
    string: { color: colors.accent },
    number: { color: colors.accent },
    comment: { color: colors.textMuted },
  };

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
          flexDirection: "column",
          backgroundColor: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: radii.lg,
          overflow: "hidden",
        }}
      >
        {fileName && (
          <div
            style={{
              display: "flex",
              padding: `${spacing.sm}px ${spacing.lg + MARKER}px`,
              borderBottom: `1px solid ${colors.border}`,
              fontFamily: "JetBrains Mono",
              fontSize: typography.fontSizeSm,
              color: colors.textMuted,
            }}
          >
            {fileName}
          </div>
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: `${spacing.md}px 0`,
            fontFamily: "JetBrains Mono",
            fontSize,
            lineHeight: 1.6,
          }}
        >
          {lines.map((line, index) => {
            const isHighlighted = highlightedLines.includes(index + 1);
            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  position: "relative",
                  padding: `0 ${spacing.lg}px`,
                  borderLeft: `${MARKER}px solid ${isHighlighted ? colors.accent : "transparent"}`,
                  minHeight: fontSize * 1.6,
                }}
              >
                {isHighlighted && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundColor: colors.accent,
                      opacity: 0.14,
                    }}
                  />
                )}
                {lineNumbers && (
                  <span
                    aria-hidden
                    style={{
                      whiteSpace: "pre",
                      color: isHighlighted ? colors.text : colors.textMuted,
                    }}
                  >
                    {`${index + 1}`.padStart(numberLength - 2).padEnd(numberLength)}
                  </span>
                )}
                {line.length > 0 && (
                  <p style={{ display: "flex", margin: 0, whiteSpace: "pre" }}>
                    {line.map(({ type, text }, part) => (
                      <span key={part} style={partStyles[type]}>
                        {text}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {caption && (
        <p
          style={{
            fontSize: typography.fontSizeMd,
            color: colors.textMuted,
            margin: 0,
            marginTop: spacing.lg,
            lineHeight: 1.4,
          }}
        >
          {caption}
        </p>
      )}
    </SlideLayout>
  );
}
