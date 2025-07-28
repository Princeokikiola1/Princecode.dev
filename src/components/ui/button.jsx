import React from "react";
import classNames from "classnames";

export const Button = ({ children, variant = "default", className = "", ...props }) => {
  const base = "px-4 py-2 rounded-lg font-medium transition duration-300";
  const variants = {
    default: "bg-cyan-600 text-white hover:bg-cyan-700",
    secondary: "bg-white text-black hover:bg-gray-200",
    ghost: "bg-transparent text-cyan-400 border border-cyan-400 hover:bg-cyan-400 hover:text-black"
  };

  return (
    <button className={classNames(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};
