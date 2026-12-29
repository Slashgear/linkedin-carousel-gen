import { ChecklistSlide, CoverSlide, CTASlide, ListSlide } from "../../src/slides/generic";
import { blueTheme } from "../../src/theme";

export const slides = [
  <CoverSlide
    theme={blueTheme}
    badge="6 TIPS"
    title="Boost Your *Productivity*"
    subtitle="Simple habits for developers"
    style={{
      // Replaces the plain color of the theme
      backgroundImage: "radial-gradient(circle at 85% 10%, #2563eb, transparent 65%)",
    }}
  />,
  <ListSlide
    theme={blueTheme}
    badge="THE ESSENTIALS"
    title="Protect your *focus*"
    items={[
      { text: "Start your morning with the hardest task", highlight: "hardest task" },
      { text: "Take a break every 90 minutes", highlight: "break" },
      { text: "Turn off notifications while coding", highlight: "notifications" },
      { text: "Group your meetings on the same days", highlight: "same days" },
      { text: "Write down where you stopped", highlight: "where you stopped" },
      { text: "Plan tomorrow before leaving today", highlight: "tomorrow" },
    ]}
  />,
  <ChecklistSlide
    theme={blueTheme}
    badge="TRY IT"
    title="Your first *week*"
    items={[
      { text: "Pick one habit, not six", checked: true },
      { text: "Block two hours a day in your calendar", checked: true },
      { text: "Close the tabs you don’t need", checked: true },
      { text: "Tell your team when you are offline", checked: true },
      { text: "Look back on Friday, and adjust", checked: false },
    ]}
  />,
  <CTASlide
    theme={blueTheme}
    title="Want *more tips*?"
    subtitle="One habit to try every week"
    ctaLabel="Read the guide"
    ctaUrl="example.com/tips"
    style={{
      backgroundImage: "radial-gradient(circle at 50% 110%, #2563eb, transparent 65%)",
    }}
  />,
];
