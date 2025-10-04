// MarkdownContext.tsx
import { MessageContext } from "@hooks/useMessage";
import { useCallback, useState, type PropsWithChildren } from "react";

// Define context shape
export interface MessageContextType {
  message: string;
  showMessage: (val: string) => void;
  messageId: number;
  hideMessage: () => void;
}

// Provider component
export const MessageProvider = ({ children }: PropsWithChildren) => {
  const [message, setMessage] = useState<string>("");
  const [messageId, setMessageId] = useState<number>(0);

  const showMessage = useCallback((val: string) => {
    setMessage(val);
    setMessageId(Math.floor(Math.random() * 10000));
  }, []);

  const hideMessage = useCallback(() => {
    setMessage("");
    setMessageId(0);
  }, []);

  return (
    <MessageContext.Provider
      value={{ message, showMessage, messageId, hideMessage }}
    >
      {children}
    </MessageContext.Provider>
  );
};
