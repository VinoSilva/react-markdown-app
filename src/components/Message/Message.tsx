// Import hooks
import { useMessage } from "@hooks/useMessage";
import { useEffect, useState } from "react";

const Message = () => {
  const { message, messageId } = useMessage();

  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (message && messageId) {
      setVisible(true);

      const timerId = setTimeout(() => {
        setVisible(false);
      }, 5000);

      return () => {
        clearTimeout(timerId);
      };
    }
  }, [message, messageId]);

  return (
    <button
      className={`absolute left-1/2 duration-250 transition-all -translate-x-1/2 ${
        visible ? "top-20" : "-top-44"
      } font-montserrat font-light p-6 cursor-pointer rounded-lg bg-slate-100 border-[1px] border-slate-400 max-w-3/4 min-w-[500px]`}
      onClick={() => {
        setVisible(false);
      }}
    >
      {message}
    </button>
  );
};

export default Message;
