// Import libraries
import type { MessageContextType } from "contexts/MessageProvider";
import { createContext, useContext } from "react";

export const MessageContext = createContext<MessageContextType | undefined>(
  undefined
);

// Custom hook to use theme context
export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context)
    throw new Error("useMessage must be used within a MessageProvider");
  return context;
};
