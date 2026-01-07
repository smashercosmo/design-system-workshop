import type { StoryObj } from "@storybook/react-vite";

import { Button } from "./Button";

const meta = {
  title: "Button",
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => {
    return (
      <div style={{ display: "flex", gap: "1rem", flexDirection: "column" }}>
        <div style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
          <Button size="small">This is a button</Button>
          <Button size="medium">This is a button</Button>
          <Button size="large">This is a button</Button>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
          <Button size="small" isDisabled>This is a disabled button</Button>
          <Button size="medium" isDisabled>This is a disabled button</Button>
          <Button size="large" isDisabled>This is a disabled button</Button>
        </div>
      </div>
    );
  },
};
