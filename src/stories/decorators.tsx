import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Decorator } from "@storybook/react-vite";
import type { CarouselSlide } from "../lib/render";
import * as theme from "../theme";

const SLIDE_WIDTH = 1080;

/** Height of the slides, by size */
export const sizes = { square: 1080, portrait: 1350 };

export const themes = {
  dark: theme.darkTheme,
  light: theme.lightTheme,
  blue: theme.blueTheme,
  green: theme.greenTheme,
  red: theme.redTheme,
  purple: theme.purpleTheme,
  orange: theme.orangeTheme,
};

/** Show a slide at the size of its frame */
export function SlidePreview({
  children,
  width,
  size = "square",
  style,
}: {
  children: ReactNode;
  width: CSSProperties["width"];
  size?: keyof typeof sizes;
  style?: CSSProperties;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const element = frame.current!;
    const update = () => setScale(element.clientWidth / SLIDE_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      style={{
        width,
        aspectRatio: `${SLIDE_WIDTH} / ${sizes[size]}`,
        overflow: "hidden",
        borderRadius: 8,
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
        ...style,
      }}
    >
      <div
        style={{
          width: SLIDE_WIDTH,
          height: sizes[size],
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          // The docs pages set another one
          lineHeight: "normal",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Set `parameters: { slidePreview: false }` on the stories that are not a single slide */
export const withSlidePreview: Decorator = (Story, { globals, parameters, viewMode }) => {
  if (parameters.slidePreview === false) return <Story />;

  // Smaller than the screen on phones. The docs have margins on each side
  const margins = viewMode === "docs" ? 110 : 32;
  return (
    <SlidePreview
      size={globals.size as keyof typeof sizes}
      width={`min(648px, 100vw - ${margins}px)`}
    >
      <Story />
    </SlidePreview>
  );
};

/** Use the theme of the toolbar, unless the story sets its own */
export const withTheme: Decorator = (Story, { args, globals }) => (
  <Story args={{ theme: themes[globals.theme as keyof typeof themes], ...args }} />
);

const getSlide = (slide: CarouselSlide): ReactNode =>
  typeof slide === "object" && slide !== null && "slide" in slide ? slide.slide : slide;

interface GalleryPreviewProps {
  slides: CarouselSlide[];
  pdfUrl: string;
  title: string;
  description?: string;
}

export function GalleryPreview({ slides, pdfUrl, title, description }: GalleryPreviewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>{title}</h2>
        {description && <p style={{ margin: 0, fontSize: 14, color: "#666" }}>{description}</p>}
        <a
          href={pdfUrl}
          download
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            backgroundColor: "#0066cc",
            color: "white",
            borderRadius: 6,
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 500,
            width: "fit-content",
          }}
        >
          Download PDF
        </a>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        {slides.map((slide, index) => (
          <SlidePreview key={index} width="min(432px, 100%)">
            {getSlide(slide)}
          </SlidePreview>
        ))}
      </div>
    </div>
  );
}
