import type { ReactNode } from "react";
import type { DescribedSlide } from "../../src/lib/render";
import {
  Badge,
  FadedImage,
  Footer,
  KeyValueRow,
  Slide,
  Subtitle,
  Title,
} from "../../src/slides/components";
import { logo, theme } from "./brand";

/** Photos of the slides, as data URLs */
export interface Photos {
  bumblebee: string;
  butterfly: string;
  hoverfly: string;
  redTailed: string;
  field: string;
}

const { colors, typography } = theme;
const TOTAL = 6;

const PageFooter = ({ current }: { current: number }) => (
  <Footer theme={theme} logoUrl={logo} logoSize={44} current={current} total={TOTAL}>
    Meadowatch
  </Footer>
);

const Species = ({ photo, name, hint }: { photo: string; name: string; hint: string }) => (
  <div style={{ display: "flex", flexDirection: "column", width: 468 }}>
    <img
      src={photo}
      alt=""
      style={{
        width: 468,
        height: 270,
        objectFit: "cover",
        objectPosition: "50% 25%",
        borderRadius: 20,
      }}
    />
    <span
      style={{
        fontFamily: typography.headingFontFamily,
        fontSize: 32,
        fontWeight: 700,
        marginTop: 14,
      }}
    >
      {name}
    </span>
    <span style={{ fontSize: 26, color: colors.textMuted, marginTop: 4 }}>{hint}</span>
  </div>
);

const Portrait = ({ photo, name, signs }: { photo: string; name: string; signs: string[] }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 456 }}>
    <img
      src={photo}
      alt=""
      style={{
        width: 380,
        height: 380,
        boxSizing: "border-box",
        objectFit: "cover",
        objectPosition: "62% 50%",
        borderRadius: 190,
        border: `10px solid ${colors.surface}`,
      }}
    />
    <h2
      style={{
        fontFamily: typography.headingFontFamily,
        fontSize: 46,
        fontWeight: 700,
        margin: "20px 0 12px",
      }}
    >
      {name}
    </h2>
    {signs.map((sign) => (
      <span key={sign} style={{ fontSize: 34, lineHeight: 1.45 }}>
        {sign}
      </span>
    ))}
  </div>
);

const Step = ({ number, children }: { number: number; children: ReactNode }) => (
  <li style={{ display: "flex", alignItems: "center", gap: 40 }}>
    {/* Hidden, because the list already has numbers */}
    <span
      aria-hidden
      style={{
        fontFamily: typography.headingFontFamily,
        fontSize: 150,
        fontWeight: 700,
        lineHeight: 1,
        width: 110,
        color: colors.accent,
      }}
    >
      {number}
    </span>
    <span style={{ flex: 1, fontSize: 38, lineHeight: 1.35 }}>{children}</span>
  </li>
);

/** The photos are parameters: files in the PDF, and URLs in Storybook */
export const createSlides = (photos: Photos): DescribedSlide[] => [
  {
    alt: "Close-up of a bumblebee on a purple flower.",
    slide: (
      <Slide theme={theme} style={{ justifyContent: "flex-end" }}>
        <FadedImage
          imageUrl={photos.bumblebee}
          height="66%"
          fadeStart={72}
          style={{ objectPosition: "60% 50%" }}
        />
        <div style={{ display: "flex", marginBottom: 28 }}>
          <Badge theme={theme} style={{ backgroundColor: "#f2b632", borderRadius: 40 }}>
            June 5–13
          </Badge>
        </div>
        <Title theme={theme}>{"Ten minutes, one flower, *who comes to visit?*"}</Title>
        <Subtitle theme={theme}>Join the great garden pollinator count</Subtitle>
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={theme}>
        <Title theme={theme}>{"Last year, *you* made\nevery minute *count*"}</Title>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 48 }}>
          {[
            { value: "4,210", label: "gardens, balconies and school yards took part" },
            { value: "61,800", label: "insects counted in nine days" },
            { value: "1 in 3", label: "was a bumblebee, our most frequent visitor" },
          ].map((row, index, rows) => (
            <KeyValueRow
              key={row.value}
              theme={theme}
              {...row}
              valueStyle={{ width: 300, fontSize: 84 }}
              style={{ padding: "48px 0" }}
              divider={index < rows.length - 1}
            />
          ))}
        </div>
        <PageFooter current={2} />
      </Slide>
    ),
  },
  {
    alt: "Four photos, one for each insect.",
    slide: (
      <Slide theme={theme}>
        <Title theme={theme} style={{ fontSize: 64, marginBottom: 32 }}>
          {"Four *visitors* to look for"}
        </Title>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          <Species
            photo={photos.bumblebee}
            name="Buff-tailed bumblebee"
            hint="Two yellow bands, pale tail"
          />
          <Species
            photo={photos.redTailed}
            name="Red-tailed bumblebee"
            hint="All black, with an orange-red tail"
          />
          <Species
            photo={photos.butterfly}
            name="Peacock butterfly"
            hint="A large eyespot on each wing"
          />
          <Species
            photo={photos.hoverfly}
            name="Marmalade hoverfly"
            hint="Orange, with thin double stripes"
          />
        </div>
        <PageFooter current={3} />
      </Slide>
    ),
  },
  {
    alt: "On the left, a furry bumblebee. On the right, a slender hoverfly with orange stripes.",
    slide: (
      <Slide theme={theme}>
        <Title theme={theme}>{"*Bee* or *hoverfly*?"}</Title>
        <Subtitle theme={theme}>Many hoverflies dress up as bees. Look closer:</Subtitle>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40 }}>
          <Portrait
            photo={photos.bumblebee}
            name="Bee"
            signs={["Four wings", "Long antennae", "Often furry"]}
          />
          <Portrait
            photo={photos.hoverfly}
            name="Hoverfly"
            signs={["Two wings", "Short antennae", "Very large eyes"]}
          />
        </div>
        <PageFooter current={4} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={theme}>
        <Title theme={theme}>{"*Three steps*, no experience needed"}</Title>
        <ol
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            listStyle: "none",
            margin: 0,
            marginTop: 56,
            padding: 0,
          }}
        >
          <Step number={1}>Pick a flower on a dry day, between 11 am and 5 pm.</Step>
          <Step number={2}>Watch it for ten minutes, and count each insect that lands.</Step>
          <Step number={3}>Send us your count, even if it is zero: that helps too.</Step>
        </ol>
        <PageFooter current={5} />
      </Slide>
    ),
  },
  {
    alt: "A field full of blue cornflowers.",
    slide: (
      <Slide theme={theme}>
        {/* The fade goes up, instead of down */}
        <FadedImage
          imageUrl={photos.field}
          height="56%"
          style={{
            top: "44%",
            maskImage: "linear-gradient(to top, black 60%, transparent)",
          }}
        />
        <img src={logo} alt="" style={{ width: 88, height: 88, marginBottom: 32 }} />
        <Title theme={theme} style={{ fontSize: 88, lineHeight: 1.1 }}>
          {"Your flowers have *stories to tell*"}
        </Title>
        <div style={{ display: "flex", marginTop: 40 }}>
          <Badge
            theme={theme}
            style={{
              backgroundColor: colors.text,
              color: colors.background,
              fontSize: 38,
              padding: "22px 44px",
              borderRadius: 50,
            }}
          >
            example.com/count
          </Badge>
        </div>
      </Slide>
    ),
  },
];
