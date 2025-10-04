// Import libraries
import type { PropsWithChildren } from "react";

const Tag = ({ children }: PropsWithChildren) => {
  return (
    <div className="p-1 px-2 border-[1px] rounded-lg font-montserrat text-sm text-white bg-blue-500">
      {children}
    </div>
  );
};

export default Tag;
