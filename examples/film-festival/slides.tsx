import type { CSSProperties } from "react";
import type { DescribedSlide } from "../../src/lib/render";
import { Footer, KeyValueRow, Slide, Title } from "../../src/slides/components";
import type { Theme } from "../../src/theme";
import { cobalt, green, mustard, night, pink, tomato } from "./brand";

const TOTAL = 6;

const PageFooter = ({ theme, current }: { theme: Theme; current: number }) => (
  <Footer theme={theme} current={current} total={TOTAL} style={{ fontWeight: 700 }}>
    Night Reel Festival
  </Footer>
);

/** Titles of a poster: huge, in capitals and tight */
const Headline = ({
  theme,
  size,
  style,
  children,
}: {
  theme: Theme;
  size?: number;
  style?: CSSProperties;
  children: string;
}) => (
  <Title
    theme={theme}
    style={{
      fontSize: size ?? theme.typography.fontSizeXl,
      lineHeight: 0.98,
      letterSpacing: "-0.03em",
      ...style,
    }}
  >
    {children}
  </Title>
);

/** Film reel, partly outside of the slide */
const Reel = ({
  size,
  color,
  hole,
  style,
}: {
  size: number;
  color: string;
  hole: string;
  style: CSSProperties;
}) => (
  <svg
    aria-hidden
    width={size}
    height={size}
    viewBox="0 0 200 200"
    style={{ position: "absolute", ...style }}
  >
    <circle cx="100" cy="100" r="100" fill={color} />
    {[0, 1, 2, 3, 4].map((index) => {
      const angle = (index * 2 * Math.PI) / 5 - 0.3;
      return (
        <circle
          key={index}
          cx={100 + 58 * Math.cos(angle)}
          cy={100 + 58 * Math.sin(angle)}
          r="25"
          fill={hole}
        />
      );
    })}
    <circle cx="100" cy="100" r="11" fill={hole} />
  </svg>
);

const BigNumber = ({ value, label }: { value: string; label: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
    <span
      style={{
        fontFamily: cobalt.typography.headingFontFamily,
        width: 470,
        fontSize: 310,
        lineHeight: 0.85,
        letterSpacing: "-0.05em",
        color: cobalt.colors.accent,
      }}
    >
      {value}
    </span>
    <span
      style={{ fontFamily: cobalt.typography.headingFontFamily, fontSize: 76, lineHeight: 1.1 }}
    >
      {label}
    </span>
  </div>
);

export const slides: DescribedSlide[] = [
  {
    alt: "Poster with a large film reel on an orange background.",
    slide: (
      <Slide theme={tomato}>
        <Reel
          size={540}
          color={tomato.colors.text}
          hole={tomato.colors.background}
          style={{ top: -170, right: -190 }}
        />
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <Headline theme={tomato} size={176}>
            {"SHORT\nFILMS,\n*LONG\nNIGHTS*"}
          </Headline>
          <span style={{ fontSize: 38, fontWeight: 700, marginTop: 36 }}>
            Night Reel Festival · October 14–17
          </span>
        </div>
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={cobalt}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <BigNumber value="48" label="films" />
          <BigNumber value="19" label="countries" />
          <BigNumber value="4" label="nights" />
        </div>
        <PageFooter theme={cobalt} current={2} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={mustard}>
        <Headline theme={mustard} style={{ marginBottom: 40 }}>
          {"ONE *MOOD*\nA NIGHT"}
        </Headline>
        {[
          { value: "THU 14", label: "Laugh: comedies under ten minutes" },
          { value: "FRI 15", label: "Shiver: horror, with the lights off" },
          { value: "SAT 16", label: "Wonder: animation from everywhere" },
          { value: "SUN 17", label: "Cry: first love, last trains" },
        ].map((row) => (
          <KeyValueRow
            key={row.value}
            theme={mustard}
            {...row}
            valueStyle={{ width: 260 }}
            style={{
              borderBottom: "none",
              borderTop: `6px solid ${mustard.colors.text}`,
              padding: "38px 0",
            }}
          />
        ))}
        <PageFooter theme={mustard} current={3} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={green}>
        <Headline theme={green} size={176}>
          {"YOU\nARE THE\n*JURY*"}
        </Headline>
        {/* A ticket, with notches made of circles in the color of the slide */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            marginTop: 56,
            padding: "44px 72px",
            backgroundColor: green.colors.accent,
            color: green.colors.background,
          }}
        >
          <span style={{ fontSize: 40, lineHeight: 1.35, width: 480 }}>
            Every night, the room picks the winner by a show of hands.
          </span>
          <span
            style={{
              fontFamily: green.typography.headingFontFamily,
              fontSize: 60,
              lineHeight: 1.05,
              whiteSpace: "pre",
            }}
          >
            {"1 SEAT\n1 VOTE"}
          </span>
          {[{ left: -30 }, { right: -30 }].map((side, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                top: 74,
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: green.colors.background,
                ...side,
              }}
            />
          ))}
        </div>
        <PageFooter theme={green} current={4} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={pink}>
        <Reel
          size={500}
          color={pink.colors.accent}
          hole={pink.colors.background}
          style={{ bottom: 130, right: -170 }}
        />
        <Headline theme={pink} size={136}>
          {"GOT A FILM\n*IN A\nDRAWER?*"}
        </Headline>
        <p style={{ fontSize: 42, lineHeight: 1.4, margin: 0, marginTop: 48, width: 580 }}>
          Send it to us. Shot on a phone or on 16 mm, it only has to be yours and last less than 15
          minutes.
        </p>
        <span style={{ fontSize: 42, fontWeight: 700, marginTop: 36 }}>Before June 30</span>
        <PageFooter theme={pink} current={5} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={night}>
        <Reel
          size={540}
          color={night.colors.accent}
          hole={night.colors.background}
          style={{ top: -250, right: -180 }}
        />
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <Headline theme={night} size={150}>
            {"SAVE\nYOUR *SEAT*"}
          </Headline>
          <span style={{ fontSize: 40, lineHeight: 1.4, marginTop: 40, width: 760 }}>
            One night for the price of a popcorn, or all four with the festival pass.
          </span>
          <div style={{ display: "flex", marginTop: 48 }}>
            <span
              style={{
                fontFamily: night.typography.headingFontFamily,
                fontSize: 46,
                color: night.colors.background,
                backgroundColor: night.colors.accent,
                padding: "24px 44px",
              }}
            >
              example.com/night-reel
            </span>
          </div>
        </div>
        <PageFooter theme={night} current={6} />
      </Slide>
    ),
  },
];
