// Import libraries
import type { MarkdownContextType } from "contexts/MarkdownProvider";
import { createContext, useContext } from "react";

export const MarkdownContext = createContext<MarkdownContextType | undefined>(
  undefined
);

// Custom hook to use theme context
export const useMarkdown = () => {
  const context = useContext(MarkdownContext);
  if (!context)
    throw new Error("useMarkdown must be used within a MarkdownProvider");
  return context;
};
