// Import components
import Loading from "./Loading";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  className?: string;
}

const Button = ({
  children,
  loading,
  disabled,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`text-white cursor-pointer h-10 justify-center bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 flex gap-2 items-center disabled:bg-gray-400 ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loading className={"text-white"} /> : <span>{children}</span>}
    </button>
  );
};

export default Button;
