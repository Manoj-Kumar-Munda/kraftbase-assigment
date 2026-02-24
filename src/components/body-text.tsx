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
        "md:text-xl 2xl:text-2xl font-medium tracking-normal",
        className,
        {
          "text-muted": color == "muted",
          "text-secondary-foreground": color == "black",
          "text-lg 2xl:text-xl font-normal": size == "small",
        },
      )}
    >
      {children}
    </p>
  );
};

export default BodyText;
