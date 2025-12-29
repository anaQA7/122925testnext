import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "@/components/Test";

const meta: Meta<typeof Test> = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    header1: {
      control: { type: "text" },
      description: "Text content for the main header (h1)",
    },
    header2: {
      control: { type: "text" },
      description: "Text content for the secondary header (h2)",
    },
    header3: {
      control: { type: "text" },
      description: "Text content for the tertiary header (h3)",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the container",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

export const Default: Story = {
  args: {
    header1: "Header 1",
    header2: "Header 2",
    header3: "Header 3",
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the component with default header values, demonstrating the visual hierarchy from h1 to h3",
      },
    },
  },
};

export const CustomContent: Story = {
  args: {
    header1: "Welcome to Our Platform",
    header2: "Discover Amazing Features",
    header3: "Get Started Today",
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates the component with realistic, contextual header content",
      },
    },
  },
};

export const LongContent: Story = {
  args: {
    header1: "This is a Much Longer Main Header That Tests Text Wrapping",
    header2: "Secondary Header with Extended Content for Layout Testing",
    header3: "Tertiary Header Also with Longer Text Content",
  },
  parameters: {
    docs: {
      description: {
        story: "Tests how the component handles longer text content and potential wrapping within the fixed height containers",
      },
    },
  },
};
