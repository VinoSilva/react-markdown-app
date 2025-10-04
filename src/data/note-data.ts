// Import types
import type { TNote } from "types/note-type";

export const notesData: TNote[] = [
  {
    id: 1,
    title: "Getting Started with Markdown",
    content:
      "# Welcome\nMarkdown is **awesome** for writing clean notes.\n\n- Easy to use\n- Fast\n- Portable",
    tags: ["markdown", "notes", "tutorial"],
    createdAt: "2025-05-01T10:00:00Z",
    updatedAt: "2025-05-01T10:00:00Z",
  },
  {
    id: 2,
    title: "JavaScript Basics",
    content:
      "## Variables\nYou can declare variables using `let`, `const`, or `var`.\n\n```js\nconst name = 'John';\n```",
    tags: ["javascript", "code", "basics"],
    createdAt: "2025-04-28T15:32:10Z",
    updatedAt: "2025-04-30T09:12:45Z",
  },
  {
    id: 3,
    title: "Meeting Notes - Project Phoenix",
    content:
      "### Action Items\n- [x] Finalize design\n- [ ] Implement feature X\n- [ ] Review API contract",
    tags: ["meeting", "project", "phoenix"],
    createdAt: "2025-05-03T08:45:00Z",
    updatedAt: "2025-05-03T09:00:00Z",
  },
  {
    id: 4,
    title: "Book Summary: Deep Work",
    content:
      '## Deep Work\n> "Clarity about what matters provides clarity about what does not."\n\nKey takeaways:\n1. Focus is a skill\n2. Shallow work is dangerous',
    tags: ["books", "summary", "deep-work"],
    createdAt: "2025-04-15T18:22:10Z",
    updatedAt: "2025-04-20T08:15:00Z",
  },
  {
    id: 5,
    title: "My Fitness Plan",
    content:
      "### Weekly Schedule\n- **Monday**: Cardio 🏃\n- **Wednesday**: Strength 💪\n- **Friday**: Flexibility 🧘",
    tags: ["fitness", "health", "personal"],
    createdAt: "2025-05-05T07:30:00Z",
    updatedAt: "2025-05-05T07:45:00Z",
  },
  {
    id: 6,
    title: "Learning TypeScript",
    content:
      "# TypeScript Tips\n- Always define types\n- Use `interface` or `type`\n\n```ts\ntype User = { id: number; name: string };\n```",
    tags: ["typescript", "dev", "tips"],
    createdAt: "2025-04-10T13:50:00Z",
    updatedAt: "2025-04-11T11:00:00Z",
  },
  {
    id: 7,
    title: "Travel Wishlist",
    content:
      "### Places to Visit\n- 🇯🇵 Japan\n- 🇮🇸 Iceland\n- 🇳🇿 New Zealand\n\n> Life’s too short to stay in one place.",
    tags: ["travel", "wishlist", "personal"],
    createdAt: "2025-03-30T21:10:00Z",
    updatedAt: "2025-04-01T10:05:00Z",
  },
  {
    id: 8,
    title: "Recipe: Veggie Stir Fry",
    content:
      "## Ingredients\n- Broccoli 🥦\n- Bell Peppers 🌶️\n- Soy Sauce 🍶\n\n### Instructions\n1. Chop veggies\n2. Stir fry with sauce\n3. Serve hot",
    tags: ["recipe", "food", "vegetarian"],
    createdAt: "2025-05-02T16:00:00Z",
    updatedAt: "2025-05-02T16:15:00Z",
  },
  {
    id: 9,
    title: "Work Journal - May 1",
    content:
      "### What I did\n- Refactored login flow\n- Wrote unit tests\n\n### Tomorrow\n- Start OAuth integration",
    tags: ["work", "journal", "dev"],
    createdAt: "2025-05-01T17:30:00Z",
    updatedAt: "2025-05-01T18:00:00Z",
  },
  {
    id: 10,
    title: "Favorite Quotes",
    content:
      "> “Simplicity is the ultimate sophistication.” — Leonardo da Vinci\n\n> “Code is like humor. When you have to explain it, it’s bad.” — Cory House",
    tags: ["quotes", "inspiration", "favorites"],
    createdAt: "2025-04-12T11:11:11Z",
    updatedAt: "2025-04-12T11:11:11Z",
  },
];
