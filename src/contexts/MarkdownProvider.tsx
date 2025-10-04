// MarkdownContext.tsx
import { MarkdownContext } from "@hooks/useMarkdown";
import { useState, type PropsWithChildren } from "react";

// Define context shape
export interface MarkdownContextType {
  isRenderMarkdown: boolean;
  toggleRenderMarkdown: () => void;
}

// Provider component
export const MarkdownProvider = ({ children }: PropsWithChildren) => {
  const [isRenderMarkdown, setIsRenderMarkdown] = useState<boolean>(true);

  const toggleRenderMarkdown = () => {
    setIsRenderMarkdown((prev) => !prev);
  };

  return (
    <MarkdownContext.Provider
      value={{ isRenderMarkdown, toggleRenderMarkdown }}
    >
      {children}
    </MarkdownContext.Provider>
  );
};
