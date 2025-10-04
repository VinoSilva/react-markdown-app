// Import libraries
import { type JSX } from "react";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: JSX.Element;
  className?: string;
}

const IconButton = ({ className, icon, ...props }: IconButtonProps) => {
  return (
    <button
      className={`cursor-pointer h-8 w-8 hover:bg-slate-300 flex justify-center items-center rounded-md ${className}`}
      {...props}
    >
      {icon}
    </button>
  );
};

export default IconButton;
