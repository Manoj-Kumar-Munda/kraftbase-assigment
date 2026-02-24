import { cn } from "../lib/utils";

type variant = "default" | "primary" | "secondary";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: variant;
}

const Button = ({ children, className, variant = "default" }: ButtonProps) => {
  const variantClass = {
    default: "px-6 py-3 rounded-3xl btn-gradient",
    primary:
      "rounded-[18px] btn-gradient py-3.5 w-54.5 ring-offset-10 ring-black/10 ring-4",
    secondary:
      "rounded-[18px] py-3.5 w-54.5 ring-offset-10 ring-black/10 ring-4 text-muted bg-white  shadow-[0px_80px_140px_0px_#1F2A4A1A] ",
  };
  const baseClass =
    " text-white text-lg font-bold flex items-center justify-center gap-2 cursor-pointer";
  return (
    <button className={cn(baseClass, variantClass[variant], className)}>
      {children}
    </button>
  );
};

export default Button;
