import { beforeAll, describe, expect, test } from "bun:test";
import type { ReactElement } from "react";
import { getPlaceholderSync } from "../src/lib/images";
import { renderSlideToPng } from "../src/lib/render";
import { Slide } from "../src/slides/components";
import * as genericSlides from "../src/slides/generic";
import * as themes from "../src/theme/presets";
import { pngSize } from "./png";

const {
  CoverSlide,
  ProblemSlide,
  SolutionSlide,
  ListSlide,
  QuoteSlide,
  StatsSlide,
  ComparisonSlide,
  ProcessSlide,
  ChecklistSlide,
  CTASlide,
  ImageTextSlide,
  ProfileSlide,
  CodeSlide,
  ChartSlide,
  BeforeAfterSlide,
} = genericSlides;

const photo = getPlaceholderSync("photo");
const avatar = getPlaceholderSync("avatar");
const logo = getPlaceholderSync("logo");

// Props shared by the slides that accept every optional decoration
const decorated = { badge: "BADGE", backgroundImage: photo, logoUrl: logo, logoSize: 96 };

// For each slide: required props only, then variants that use the optional props
const cases: Record<keyof typeof genericSlides, Record<string, ReactElement>> = {
  CoverSlide: {
    minimal: <CoverSlide title="Title" />,
    full: <CoverSlide {...decorated} title="A great title" highlight="great" subtitle="Subtitle" />,
  },
  ProblemSlide: {
    minimal: <ProblemSlide title="Title" problems={[{ text: "Problem" }]} />,
    full: <ProblemSlide {...decorated} title="Title" problems={[{ text: "Problem", icon: "!" }]} />,
  },
  SolutionSlide: {
    minimal: <SolutionSlide title="Title" solutions={[{ title: "Solution" }]} />,
    full: (
      <SolutionSlide
        {...decorated}
        title="Title"
        solutions={[{ title: "Solution", description: "Description", icon: "1" }]}
      />
    ),
    grid: (
      <SolutionSlide title="Title" layout="grid" solutions={[{ title: "One" }, { title: "Two" }]} />
    ),
  },
  ListSlide: {
    minimal: <ListSlide title="Title" items={[{ text: "Item" }]} />,
    full: (
      <ListSlide
        title="Title"
        badge="BADGE"
        logoUrl={logo}
        numbered
        items={[{ text: "An important item", highlight: "important" }]}
      />
    ),
  },
  QuoteSlide: {
    minimal: <QuoteSlide quote="Quote" author="Author" />,
    full: (
      <QuoteSlide {...decorated} quote="Quote" author="Author" role="Role" avatarUrl={avatar} />
    ),
  },
  StatsSlide: {
    minimal: <StatsSlide stats={[{ value: "42", label: "Answer" }]} />,
    full: <StatsSlide {...decorated} title="Title" stats={[{ value: "42", label: "Answer" }]} />,
    grid: (
      <StatsSlide
        layout="grid"
        stats={[
          { value: "1", label: "One" },
          { value: "2", label: "Two" },
        ]}
      />
    ),
  },
  ComparisonSlide: {
    minimal: (
      <ComparisonSlide
        leftTitle="Left"
        rightTitle="Right"
        leftItems={[{ text: "Old" }]}
        rightItems={[{ text: "New" }]}
      />
    ),
    full: (
      <ComparisonSlide
        {...decorated}
        title="Title"
        mode="vs"
        leftTitle="Left"
        rightTitle="Right"
        leftItems={[{ text: "Old" }]}
        rightItems={[{ text: "New" }]}
      />
    ),
  },
  ProcessSlide: {
    minimal: <ProcessSlide title="Title" steps={[{ title: "Step" }]} />,
    full: (
      <ProcessSlide
        {...decorated}
        title="Title"
        steps={[{ title: "Step", description: "Description", icon: "A" }, { title: "Next" }]}
      />
    ),
  },
  ChecklistSlide: {
    minimal: <ChecklistSlide title="Title" items={[{ text: "Item" }]} />,
    full: (
      <ChecklistSlide
        title="Title"
        badge="BADGE"
        logoUrl={logo}
        items={[
          { text: "A done item", highlight: "done", checked: true },
          { text: "To do", checked: false },
        ]}
      />
    ),
  },
  CTASlide: {
    minimal: <CTASlide title="Title" ctaLabel="Label" ctaUrl="example.com" />,
    full: (
      <CTASlide
        {...decorated}
        title="Title"
        subtitle="Subtitle"
        icon="!"
        ctaLabel="Label"
        ctaUrl="example.com"
      />
    ),
  },
  ImageTextSlide: {
    minimal: <ImageTextSlide title="Title" imageUrl={photo} />,
    full: (
      <ImageTextSlide
        title="Title"
        subtitle="Subtitle"
        imageUrl={photo}
        badge="BADGE"
        logoUrl={logo}
        position="top"
        overlay={false}
      />
    ),
  },
  ProfileSlide: {
    minimal: <ProfileSlide name="Name" role="Role" />,
    full: (
      <ProfileSlide
        {...decorated}
        name="Name"
        role="Role"
        bio="Bio"
        avatarUrl={avatar}
        socials={[{ platform: "GitHub", handle: "name" }]}
      />
    ),
  },
  CodeSlide: {
    minimal: <CodeSlide code="let a = 1;" />,
    full: (
      <CodeSlide
        title="Title"
        badge="BADGE"
        logoUrl={logo}
        code={"if (a) {\n\n  b();\n}"}
        fileName="a.js"
        highlightedLines={[3]}
        lineNumbers
        caption="Caption"
        codeSize={28}
      />
    ),
    empty: <CodeSlide code="" />,
  },
  ChartSlide: {
    minimal: <ChartSlide title="Title" items={[{ label: "One", value: 1 }]} />,
    full: (
      <ChartSlide
        title="Title"
        badge="BADGE"
        logoUrl={logo}
        unit="%"
        source="Source"
        items={[
          { label: "One", value: 1, highlighted: true },
          { label: "Two", value: 2, valueLabel: "two" },
        ]}
      />
    ),
    columns: <ChartSlide title="Title" layout="columns" items={[{ label: "One", value: 0 }]} />,
  },
  BeforeAfterSlide: {
    minimal: <BeforeAfterSlide beforeUrl={photo} afterUrl={avatar} />,
    full: (
      <BeforeAfterSlide
        title="Title"
        badge="BADGE"
        logoUrl={logo}
        beforeUrl={photo}
        afterUrl={avatar}
        layout="column"
        fit="contain"
        imagePosition="top"
      />
    ),
  },
};

describe("generic slides", () => {
  let blank: Buffer;

  beforeAll(async () => {
    blank = await renderSlideToPng(<Slide>{null}</Slide>);
  });

  for (const [name, variants] of Object.entries(cases)) {
    for (const [variant, element] of Object.entries(variants)) {
      test(`${name} renders (${variant})`, async () => {
        const png = await renderSlideToPng(element);

        expect(pngSize(png)).toEqual({ width: 1080, height: 1080 });
        expect(png.equals(blank)).toBe(false);
      });
    }
  }
});

describe("themes", () => {
  for (const [name, theme] of Object.entries(themes)) {
    test(`${name} renders`, async () => {
      const png = await renderSlideToPng(<CoverSlide theme={theme} title="Title" />);

      expect(pngSize(png)).toEqual({ width: 1080, height: 1080 });
    });
  }
});
