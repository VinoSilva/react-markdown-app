// Import libraries
import { useMemo, useState, type PropsWithChildren } from "react";
import { createPortal } from "react-dom";

// Import hooks
import { useClickOutside } from "@hooks/useClickOutside";

interface ModalProps {
  id: string;
  onClose?: () => void;
  className?: string;
}

const Modal = ({
  id,
  className,
  onClose,
  children,
}: PropsWithChildren<ModalProps>) => {
  const [modalRef, setModalRef] = useState<HTMLDivElement>();

  useClickOutside(modalRef as HTMLElement, () => {
    if (onClose) {
      onClose();
    }
  });

  const position = useMemo(() => {
    const el = document.getElementById(id);

    if (el && modalRef) {
      const { x, y, height, width } = el.getBoundingClientRect();

      return {
        x,
        y: y + height,
        width,
      };
    }

    return {
      x: 0,
      y: 0,
      width: 0,
    };
  }, [id, modalRef]);

  return createPortal(
    <div
      ref={(ref) => {
        if (ref) {
          setModalRef(ref);
        }
      }}
      className={`absolute border-slate-400 border-[1px] p-2 rounded-lg ${className} border-content`}
      style={{
        top: position.y,
        left: position.x,
        width: position.width,
        maxWidth: position.width,
      }}
    >
      {children}
    </div>,
    document.getElementById("portal") as Element
  );
};

export default Modal;
