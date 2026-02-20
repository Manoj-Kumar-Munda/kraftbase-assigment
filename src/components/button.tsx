import { cn } from "../lib/utils";

type variant = "default" | "primary" | "secondary";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: variant;
}

const Button = ({ children, className, variant = "default" }: ButtonProps) => {
  const variantClass = {
    default: "px-6 py-3 rounded-3xl",
    primary: "rounded-[18px]",
    secondary: " rounded-[18px] shadow-[0_80px_140px_0px_#1F2A4A1A] ",
  };
  const baseClass = "btn-gradient text-white text-lg font-bold";
  return (
    <button className={cn(baseClass, variantClass[variant], className)}>
      {children}
    </button>
  );
};

export default Button;
