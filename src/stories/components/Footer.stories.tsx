import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer, Slide, Subtitle, Title } from "../../slides/components";

const meta: Meta<typeof Footer> = {
  title: "Components/Footer",
  component: Footer,
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme}>
        <Title theme={args.theme}>The footer stays at the bottom</Title>
        <Subtitle theme={args.theme}>Whatever the height of the content above it</Subtitle>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const LogoAndPagination: Story = {
  args: { logoUrl: "logo.svg", current: 2, total: 5 },
};

export const WithText: Story = {
  args: { logoUrl: "logo.svg", children: "example.com", current: 2, total: 5 },
};

export const PaginationOnly: Story = {
  args: { current: 2, total: 5 },
};

export const TextOnly: Story = {
  args: { children: "@devtips" },
};
