import type { Meta, StoryObj } from "@storybook/react-vite";
import { KeyValueRow, Slide, Title } from "../../slides/components";

const meta: Meta<typeof KeyValueRow> = {
  title: "Components/KeyValueRow",
  component: KeyValueRow,
  args: { value: "50+", label: "Participants" },
  decorators: [
    (Story, { args }) => (
      <Slide theme={args.theme} style={{ justifyContent: "center" }}>
        <Story />
      </Slide>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof KeyValueRow>;

export const Default: Story = {};

export const LargeValue: Story = {
  args: { valueStyle: { width: 300, fontSize: 104 } },
};

export const Schedule: Story = {
  render: ({ theme }) => (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Title theme={theme} style={{ marginBottom: 24 }}>
        {"Save the *dates*"}
      </Title>
      <KeyValueRow theme={theme} value="March 3" label="Tickets on sale" />
      <KeyValueRow theme={theme} value="April 10" label="Program published" />
      <KeyValueRow theme={theme} value="May 12" label="Conference day" divider={false} />
    </div>
  ),
};
