import { cn } from "../lib/utils";

interface BodyTextProps {
  className?: string;
  children: React.ReactNode;
  color?: "black" | "muted";
  size?: "small" | "lg";
}

const BodyText = ({
  className,
  children,
  color = "muted",
  size = "lg",
}: BodyTextProps) => {
  return (
    <p
      className={cn(
        "sm:text-xl lg:text-2xl font-medium tracking-normal",
        className,
        {
          "text-muted": color == "muted",
          "text-secondary-foreground": color == "black",
          "text-lg lg:text-xl font-normal": size == "small",
        },
      )}
    >
      {children}
    </p>
  );
};

export default BodyText;
