import type { Meta, StoryObj } from "@storybook/react";
import { DeepDive } from "@/components/DeepDive";

const meta: Meta<typeof DeepDive> = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The main heading for the deep dive section",
    },
    description: {
      control: { type: "text" },
      description: "Optional descriptive text below the title",
    },
    variant: {
      control: { type: "radio" },
      options: ["default", "featured", "compact"],
      description: "Visual style variant of the container",
    },
    children: {
      control: { type: "text" },
      description: "Content to display inside the container",
    },
  },
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

export const Default: Story = {
  args: {
    title: "Understanding React Hooks",
    description: "A comprehensive guide to modern React patterns and best practices for state management.",
    variant: "default",
    children: "React Hooks revolutionized how we write components by allowing us to use state and lifecycle features in functional components. This deep dive explores useState, useEffect, and custom hooks with practical examples.",
  },
  parameters: {
    docs: {
      description: {
        story: "The default variant provides clean, minimal styling with subtle shadows",
      },
    },
  },
};

export const Featured: Story = {
  args: {
    title: "Advanced TypeScript Patterns",
    description: "Master complex type systems and utility types for better developer experience.",
    variant: "featured",
    children: "TypeScript's advanced features like conditional types, mapped types, and template literal types enable powerful abstractions. Learn how to leverage these tools to create type-safe, maintainable codebases.",
  },
  parameters: {
    docs: {
      description: {
        story: "The featured variant uses gradient backgrounds and enhanced shadows for emphasis",
      },
    },
  },
};

export const Compact: Story = {
  args: {
    title: "Quick Tips",
    description: "Essential shortcuts and productivity hacks.",
    variant: "compact",
    children: "Use keyboard shortcuts, leverage dev tools, and automate repetitive tasks to boost your development workflow.",
  },
  parameters: {
    docs: {
      description: {
        story: "The compact variant uses less padding and smaller border radius for tighter layouts",
      },
    },
  },
};

export const WithoutDescription: Story = {
  args: {
    title: "Code Examples",
    variant: "default",
    children: "Here are some practical examples demonstrating the concepts we've discussed. Each example includes detailed comments explaining the implementation details.",
  },
  argTypes: {
    description: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the component when description is omitted",
      },
    },
  },
};
