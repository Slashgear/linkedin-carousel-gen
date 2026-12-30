import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "../theme";
import { SlideBody } from "./body";
import { Badge } from "./components";

export interface SlideLayoutProps {
  /** Label in the top left corner */
  badge?: string;
  backgroundImage?: string;
  /** Logo in the top right corner */
  logoUrl?: string;
  logoSize?: number;
  /** Element at the bottom of the slide */
  footer?: ReactNode;
  theme: Theme;
  style?: CSSProperties;
  children: ReactNode;
}

/** Background, margins and header that the ready-made slides share */
export function SlideLayout({
  badge,
  backgroundImage,
  logoUrl,
  logoSize = 64,
  footer,
  theme,
  style,
  children,
}: SlideLayoutProps) {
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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: theme.spacing.lg,
        }}
      >
        {badge ? <Badge theme={theme}>{badge}</Badge> : <div />}
        {logoUrl && (
          <img
            src={logoUrl}
            alt=""
            style={{ height: logoSize, width: "auto", objectFit: "contain" }}
          />
        )}
      </div>
      <SlideBody>{children}</SlideBody>
      {footer}
    </div>
  );
}
