import type { ReactNode } from "react";
import type { DescribedSlide } from "../../src/lib/render";
import { Badge, Footer, IconRow, Slide, Subtitle, Title } from "../../src/slides/components";
import { logo, syntax, theme } from "./brand";

const { colors, typography } = theme;
const TOTAL = 6;

const PageFooter = ({ current }: { current: number }) => (
  <Footer theme={theme} logoUrl={logo} logoSize={44} current={current} total={TOTAL}>
    quillon
  </Footer>
);

const Comment = ({ children }: { children: ReactNode }) => (
  <Subtitle theme={theme} style={{ marginBottom: 20 }}>
    {"// "}
    {children}
  </Subtitle>
);

/** Window with a title bar, for code and commands */
const Window = ({ title, children }: { title: string; children: ReactNode }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      backgroundColor: colors.surface,
      border: `2px solid ${colors.border}`,
      borderRadius: 20,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "20px 28px",
        borderBottom: `2px solid ${colors.border}`,
      }}
    >
      {[syntax.removed, syntax.string, syntax.added].map((color) => (
        <div
          key={color}
          style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: color }}
        />
      ))}
      <span style={{ fontSize: 24, color: colors.textMuted, marginLeft: 12 }}>{title}</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", padding: "24px 0" }}>{children}</div>
  </div>
);

/** Line of a window. The sign shows what changed without relying on the colors */
const Line = ({
  change,
  color,
  children,
}: {
  change?: "added" | "removed";
  color?: string;
  children: ReactNode;
}) => (
  <div
    style={{
      display: "flex",
      whiteSpace: "pre",
      fontSize: 33,
      lineHeight: 1.7,
      padding: "0 28px",
      color: change ? syntax[change] : color,
      backgroundColor: change ? `${syntax[change]}1f` : undefined,
    }}
  >
    <span style={{ width: 40 }}>{change === "added" ? "+" : change === "removed" ? "-" : " "}</span>
    <span>{children}</span>
  </div>
);

const Success = ({ children }: { children: ReactNode }) => (
  <Line color={syntax.added}>
    <span style={{ marginRight: 18 }}>✓</span>
    {children}
  </Line>
);

/** One square per task. The two to run are brighter */
const Tasks = () => (
  <div aria-hidden style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    {Array.from({ length: 48 }, (_, index) => (
      <div
        key={index}
        style={{
          width: 65,
          height: 65,
          borderRadius: 12,
          backgroundColor: index === 17 || index === 31 ? colors.accent : colors.border,
        }}
      />
    ))}
  </div>
);

const Bar = ({
  label,
  seconds,
  current,
}: {
  label: string;
  seconds: number;
  current?: boolean;
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    <span style={{ fontSize: typography.fontSizeMd, color: colors.textMuted }}>{label}</span>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <div
        style={{
          width: seconds * 15,
          height: 64,
          borderRadius: "0 4px 4px 0",
          backgroundColor: current ? colors.accent : "#56657a",
        }}
      />
      <span style={{ fontSize: 48, fontWeight: 700 }}>{`${seconds} s`}</span>
    </div>
  </div>
);

export const slides: DescribedSlide[] = [
  {
    alt: "A terminal where 2 tasks run, and 46 are skipped because nothing changed.",
    slide: (
      <Slide theme={theme}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 44 }}>
          <img src={logo} alt="" style={{ width: 72, height: 72 }} />
          <Badge theme={theme} style={{ backgroundColor: syntax.string }}>
            v3.0 is out
          </Badge>
        </div>
        <Title theme={theme} style={{ fontSize: 100, lineHeight: 1.15, marginBottom: 56 }}>
          {"Stop building what *didn’t change*"}
        </Title>
        <Window title="~/shop">
          <Line>
            <span style={{ color: colors.accent, marginRight: 18 }}>$</span>
            quillon run build
          </Line>
          <Line color={colors.textMuted}>46 tasks unchanged, skipped</Line>
          <Line color={colors.textMuted}>2 tasks to run: cart, checkout</Line>
          <Success>Done in 6 s</Success>
        </Window>
      </Slide>
    ),
  },
  {
    alt: "A grid of 48 squares, one per task. Only two are lit.",
    slide: (
      <Slide theme={theme}>
        <Comment>the problem</Comment>
        <Title theme={theme} style={{ marginBottom: 48 }}>
          {"One line changed.\n*48 tasks* restarted."}
        </Title>
        <Tasks />
        <p style={{ fontSize: 38, lineHeight: 1.5, margin: 0, marginTop: 44 }}>
          Only two had to. Quillon 3 reads the imports of your code to know which ones.
        </p>
        <PageFooter current={2} />
      </Slide>
    ),
  },
  {
    alt: "Bar chart: the bar of version 3 is eight times shorter than the one of version 2.",
    slide: (
      <Slide theme={theme}>
        <Comment>the result</Comment>
        <Title theme={theme} style={{ marginBottom: 64 }}>
          {"The same build,\n*8 times faster*"}
        </Title>
        <div style={{ display: "flex", flexDirection: "column", gap: 52 }}>
          <Bar label="Quillon 2" seconds={48} />
          <Bar label="Quillon 3" seconds={6} current />
        </div>
        <span style={{ fontSize: typography.fontSizeSm, color: colors.textMuted, marginTop: 56 }}>
          Rebuild after a one-line change, in a project of 48 tasks
        </span>
        <PageFooter current={3} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={theme}>
        <Comment>the configuration</Comment>
        <Title theme={theme} style={{ marginBottom: 40 }}>
          {"*Delete* your input lists"}
        </Title>
        <Window title="quillon.config.ts">
          <Line>
            <span style={{ color: syntax.keyword }}>export default</span>
            {" {"}
          </Line>
          <Line>{"  build: {"}</Line>
          <Line change="removed">{'    inputs: ["src/**", "lib/**"],'}</Line>
          <Line change="removed">{'    ignore: ["**/*.test.ts"],'}</Line>
          <Line change="added">{'    inputs: "auto",'}</Line>
          <Line>
            {"    run: "}
            <span style={{ color: syntax.string }}>{'"tsc --build"'}</span>,
          </Line>
          <Line>{"  },"}</Line>
          <Line>{"};"}</Line>
        </Window>
        <PageFooter current={4} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={theme}>
        <Comment>also in this release</Comment>
        <Title theme={theme} style={{ marginBottom: 32 }}>
          {"Small things,\n*every day*"}
        </Title>
        <IconRow
          theme={theme}
          icon="?"
          title="quillon why"
          description="Explains why a task runs again"
        />
        <IconRow
          theme={theme}
          icon="&"
          title="Shared cache"
          description="Your CI and your team reuse the same results"
        />
        <IconRow
          theme={theme}
          icon="~"
          title="Watch mode"
          description="Restarts only what you are working on"
          divider={false}
        />
        <PageFooter current={5} />
      </Slide>
    ),
  },
  {
    alt: "",
    slide: (
      <Slide theme={theme}>
        <Comment>your turn</Comment>
        <Title theme={theme} style={{ fontSize: 84, lineHeight: 1.15, marginBottom: 56 }}>
          {"Upgrade in\n*one command*"}
        </Title>
        <Window title="~/your-project">
          <Line>
            <span style={{ color: colors.accent, marginRight: 18 }}>$</span>
            quillon upgrade
          </Line>
          <Success>Configuration migrated</Success>
        </Window>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 56 }}>
          <span style={{ fontSize: typography.fontSizeMd, color: colors.textMuted }}>
            Release notes and migration guide
          </span>
          <span style={{ fontSize: 44, fontWeight: 700, marginTop: 12 }}>
            example.com/quillon-3
          </span>
        </div>
        <PageFooter current={6} />
      </Slide>
    ),
  },
];
