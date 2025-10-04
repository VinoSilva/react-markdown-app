// Import libraries
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import classNames from "classnames";

interface LoadingProps {
  variant?: "default" | "lg" | "xl" | "2xl";
  className?: string;
}

const Loading = ({ variant = "default", className = "" }: LoadingProps) => {
  const buttonClass = classNames("text-blue-500 animate-spin", {
    "": variant === "default",
    "text-lg": variant === "lg",
    "text-xl": variant === "xl",
    "text-2xl": variant === "2xl",
  });
  return (
    <div>
      <AiOutlineLoading3Quarters className={`${buttonClass} ${className}`} />
    </div>
  );
};

export default Loading;
