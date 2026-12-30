import type { ComponentType } from "react";
import * as slides from "../../slides/generic";
import { darkTheme } from "../../theme";
import { SlidePreview } from "../decorators";
import * as BeforeAfter from "../slides/BeforeAfterSlide.stories";
import * as Chart from "../slides/ChartSlide.stories";
import * as Checklist from "../slides/ChecklistSlide.stories";
import * as Code from "../slides/CodeSlide.stories";
import * as Comparison from "../slides/ComparisonSlide.stories";
import * as Cover from "../slides/CoverSlide.stories";
import * as CTA from "../slides/CTASlide.stories";
import * as ImageText from "../slides/ImageTextSlide.stories";
import * as List from "../slides/ListSlide.stories";
import * as Problem from "../slides/ProblemSlide.stories";
import * as Process from "../slides/ProcessSlide.stories";
import * as Profile from "../slides/ProfileSlide.stories";
import * as Quote from "../slides/QuoteSlide.stories";
import * as Solution from "../slides/SolutionSlide.stories";
import * as Stats from "../slides/StatsSlide.stories";

type Choice = [slide: keyof typeof slides, story: { input: { args?: object } }, need: string];

const groups: Record<string, Choice[]> = {
  "Open and close": [
    ["CoverSlide", Cover.Default, "Make people want to swipe"],
    ["CTASlide", CTA.WithEmoji, "Tell them what to do next"],
  ],
  Explain: [
    ["ProblemSlide", Problem.Default, "Start from a problem they know"],
    ["SolutionSlide", Solution.Vertical, "Present your answer or features"],
    ["ListSlide", List.Numbered, "Give tips or takeaways"],
    ["ProcessSlide", Process.Default, "Show steps in order"],
    ["ChecklistSlide", Checklist.AllChecked, "Show what is included or done"],
    ["CodeSlide", Code.Default, "Explain a piece of code"],
  ],
  Convince: [
    ["ComparisonSlide", Comparison.BeforeAfter, "Compare two sides"],
    ["StatsSlide", Stats.Row, "Prove it with figures"],
    ["ChartSlide", Chart.Bars, "Compare values at a glance"],
    ["QuoteSlide", Quote.WithAvatar, "Let someone else say it"],
  ],
  Show: [
    ["BeforeAfterSlide", BeforeAfter.Row, "Show a change in two images"],
    ["ImageTextSlide", ImageText.Bottom, "Give atmosphere with a photo"],
    ["ProfileSlide", Profile.Full, "Introduce a person"],
  ],
};

/** Thumbnails of the ready-made slides, grouped by what they are for */
export function SlideChooser() {
  return Object.entries(groups).map(([group, choices]) => (
    <section key={group}>
      <h2>{group}</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 24,
          margin: "16px 0 40px",
        }}
      >
        {choices.map(([name, story, need]) => {
          const SlideComponent = slides[name] as ComponentType<object>;
          return (
            <a
              key={name}
              href={`./?path=/docs/slides-${name.toLowerCase()}--docs`}
              target="_top"
              style={{ color: "inherit", textDecoration: "none" }}
            >
              {/* The link already says what the slide is */}
              <div aria-hidden="true" className="sb-unstyled">
                <SlidePreview width="100%">
                  <SlideComponent {...story.input.args} {...{ theme: darkTheme }} />
                </SlidePreview>
              </div>
              <strong style={{ display: "block", marginTop: 12 }}>{need}</strong>
              <code>{name}</code>
            </a>
          );
        })}
      </div>
    </section>
  ));
}
