import { cn } from "../lib/utils";

type variant = "default" | "primary" | "secondary";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: variant;
}

const Button = ({ children, className, variant = "default" }: ButtonProps) => {
  const variantClass = {
    default: "px-4 sm:px-6 py-2.5 sm:py-3 rounded-3xl btn-gradient",
    primary:
      "rounded-[14px] sm:rounded-[18px] btn-gradient py-2.5 sm:py-3.5 px-5 sm:px-0 sm:w-54.5 ring-0 sm:ring-4 ring-offset-0 sm:ring-offset-10 ring-black/10",
    secondary:
      "rounded-[14px] sm:rounded-[18px] py-2.5 sm:py-3.5 px-5 sm:px-0 sm:w-54.5 ring-0 sm:ring-4 ring-offset-0 sm:ring-offset-10 ring-black/10 text-muted bg-white shadow-[0px_80px_140px_0px_#1F2A4A1A]",
  };
  const baseClass =
    "text-white text-sm sm:text-lg font-medium sm:font-bold flex items-center justify-center gap-2 cursor-pointer";
  return (
    <button className={cn(baseClass, variantClass[variant], className)}>
      {children}
    </button>
  );
};

export default Button;
