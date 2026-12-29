import { CoverSlide, CTASlide, ProcessSlide, StatsSlide } from "../../src/slides/generic";
import { purpleTheme } from "../../src/theme";

export const slides = [
  <CoverSlide
    theme={purpleTheme}
    badge="MARCH 17–19"
    title="Three days to *learn together*"
    subtitle="A conference by developers, for developers"
    style={{
      // Replaces the plain color of the theme
      backgroundImage: "radial-gradient(circle at 85% 10%, #9333ea, transparent 65%)",
    }}
  />,
  <ProcessSlide
    theme={purpleTheme}
    badge="WHAT TO EXPECT"
    title="Pick your *own pace*"
    steps={[
      { title: "Listen", description: "50 talks, from beginner to expert" },
      { title: "Practice", description: "Workshops in small groups" },
      { title: "Share", description: "Open discussions, on the topics you choose" },
      { title: "Meet", description: "Long breaks, and a dinner on the first night" },
    ]}
  />,
  <StatsSlide
    theme={purpleTheme}
    badge="LAST YEAR"
    title="You were *there*"
    stats={[
      { value: "2,000", label: "Attendees" },
      { value: "50", label: "Speakers" },
      { value: "98%", label: "Would come back" },
    ]}
  />,
  <CTASlide
    theme={purpleTheme}
    title="*Early bird* tickets"
    subtitle="Save 30% until the end of January"
    ctaLabel="Get your ticket"
    ctaUrl="example.com/tickets"
    style={{
      backgroundImage: "radial-gradient(circle at 50% 110%, #9333ea, transparent 65%)",
    }}
  />,
];
