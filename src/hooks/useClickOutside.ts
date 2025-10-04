import { useEffect } from "react";

export const useClickOutside = (ref: HTMLElement, func: () => void) => {
  useEffect(() => {
    const mouseEvent = (ev: MouseEvent) => {
      if (!ref.contains(ev.target as HTMLElement) && func) {
        func();
      }
    };

    if (ref) {
      window.addEventListener("mousedown", mouseEvent);

      return () => {
        window.removeEventListener("mousedown", mouseEvent);
      };
    }
  });
};
