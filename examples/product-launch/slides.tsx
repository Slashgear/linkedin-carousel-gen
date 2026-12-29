import { CoverSlide, CTASlide, SolutionSlide, StatsSlide } from "../../src/slides/generic";
import { greenTheme } from "../../src/theme";

export const slides = [
  <CoverSlide
    theme={greenTheme}
    badge="NEW RELEASE"
    title="Introducing *v2.0*"
    subtitle="The update you have been waiting for"
    style={{
      // Replaces the plain color of the theme
      backgroundImage: "radial-gradient(circle at 85% 10%, #059669, transparent 65%)",
    }}
  />,
  <SolutionSlide
    theme={greenTheme}
    badge="WHAT’S NEW"
    title="Key *features*"
    solutions={[
      { icon: "⚡", title: "Lightning fast", description: "Pages load 10 times faster" },
      { icon: "🎨", title: "New interface", description: "Find everything in two clicks" },
      { icon: "🔌", title: "API v2", description: "Connect the tools you already use" },
      { icon: "🌍", title: "12 languages", description: "Your whole team feels at home" },
    ]}
  />,
  <StatsSlide
    theme={greenTheme}
    badge="BY THE NUMBERS"
    title="What our *beta testers* got"
    stats={[
      { value: "10x", label: "Faster" },
      { value: "50%", label: "Fewer clicks" },
      { value: "99.9%", label: "Uptime" },
    ]}
  />,
  <CTASlide
    theme={greenTheme}
    title="Ready to *upgrade*?"
    subtitle="Available now for everyone"
    ctaLabel="Get started"
    ctaUrl="example.com/v2"
    style={{
      backgroundImage: "radial-gradient(circle at 50% 110%, #059669, transparent 65%)",
    }}
  />,
];
