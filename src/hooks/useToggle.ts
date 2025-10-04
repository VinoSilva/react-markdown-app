// Import libraries
import { useCallback, useState } from "react";

export const useBoolean = (initialValue: boolean = false) => {
  const [value, setValue] = useState<boolean>(initialValue);

  const toggle = useCallback(() => {
    setValue((prevValue) => !prevValue);
  }, []);

  return {
    value,
    toggle,
  };
};
