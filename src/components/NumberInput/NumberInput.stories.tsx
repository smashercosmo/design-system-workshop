import { NumberInput } from "./NumberInput";

export default {
  title: "NumberInput",
  parameters: {
    layout: "centered",
  },
};

export const Default = {
  render: () => (
    <div style={{ width: 400 }}>
      <NumberInput defaultValue={1024} minValue={0} />
      <NumberInput defaultValue={1024} minValue={0} isDisabled />
    </div>
  ),
};
