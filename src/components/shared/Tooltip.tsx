import { useMemo, useState, type JSX, type PropsWithChildren } from "react";
import { createPortal } from "react-dom";

interface TooltipProps {
  content: string | JSX.Element;
}

const ARROW_HEIGHT = 8;

const Tooltip = ({ content, children }: PropsWithChildren<TooltipProps>) => {
  const [visible, setVisible] = useState<boolean>(false);

  const [ref, setRef] = useState<HTMLDivElement>();
  const [contentRef, setContentRef] = useState<HTMLDivElement>();

  const position = useMemo<{ x: number; y: number }>(() => {
    if (ref && contentRef) {
      const { x, y, height, width } = ref.getBoundingClientRect();

      return {
        x: x - contentRef.getBoundingClientRect().width / 2 + width / 2,
        y: y + height + ARROW_HEIGHT,
      };
    }

    return {
      x: 0,
      y: 0,
    };
  }, [ref, contentRef]);

  return (
    <>
      {createPortal(
        <div
          style={{
            top: position.y,
            left: position.x,
          }}
          ref={(ref) => {
            if (ref) {
              setContentRef(ref);
            }
          }}
          className={`absolute bg-gray-900 rounded-lg font-montserrat text-white z-10 ${
            visible ? "visible" : "invisible"
          }`}
        >
          <div className="relative">
            <div className="tooltiparrow" />
            <div className="p-2">{content}</div>
          </div>
        </div>,
        document.getElementById("portal") as Element
      )}
      <div
        onMouseMove={() => {
          setVisible(true);
        }}
        onMouseLeave={() => {
          setVisible(false);
        }}
        ref={(ref) => {
          if (ref) {
            setRef(ref);
          }
        }}
      >
        {children}
      </div>
    </>
  );
};

export default Tooltip;
