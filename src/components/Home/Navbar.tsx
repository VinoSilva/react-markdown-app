// Import libraries
import type { JSX } from "react";
import { Link } from "react-router-dom";
import classNames from "classnames";

interface NavbarProps {
  items: {
    path: string;
    title: string;
    children?: JSX.Element;
    bottom?: JSX.Element;
  }[];
  top?: JSX.Element;
  bottom?: JSX.Element;
  title?: string;
  visible?: boolean;
}

const Navbar = ({
  items,
  title = "Notes",
  top,
  bottom,
  visible = true,
}: NavbarProps) => {
  const containerClass = classNames(
    "bg-slate-100 h-screen rounded-tr-xl rounded-br-xl box-content overflow-hidden transition-all duration-500 border-slate-200 border-r-[1px]",
    {
      "w-[300px] px-4": visible,
      "w-0 px-0": !visible,
    }
  );

  return (
    <div className={containerClass}>
      <div className="min-w-[300px] flex flex-col gap-y-1 items-start pt-2 pb-5 ">
        {top}
        <h1 className="text-4xl font-bold text-center pl-2 ">{title}</h1>
        <div className="flex flex-col gap-4">
          {items.map(({ path, title, children, bottom }, idx) => {
            return (
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center w-full">
                  <Link
                    className="cursor-pointer font-montserrat text-black  font-normal w-full min-h-8 hover:bg-slate-200 px-2 py-2 rounded-xl"
                    key={idx}
                    to={path}
                  >
                    {title}
                  </Link>
                  {children}
                </div>
                {bottom}
              </div>
            );
          })}
        </div>
        {bottom}
      </div>
    </div>
  );
};

export default Navbar;
