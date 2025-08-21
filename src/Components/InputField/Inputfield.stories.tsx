import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./Inputfield";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    variant: "outlined",
    size: "md",
  },
};

export const Filled: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    variant: "filled",
    size: "sm",
    helperText: "We'll never share your email",
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    variant: "ghost",
    size: "lg",
    clearable: true,
  },
};

export const Loading: Story = {
  args: {
    label: "Loading State",
    placeholder: "Fetching...",
    loading: true,
  },
};

export const Invalid: Story = {
  args: {
    label: "Invalid Field",
    placeholder: "Enter username",
    invalid: true,
    errorMessage: "This field is required",
  },
};
