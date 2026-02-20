import { type HTMLAttributes } from "react";
import { cn } from "../lib/utils";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4";
  children: React.ReactNode;
};

const headingStyles = {
  h1: "text-8xl -tracking-[5%] leading-tight font-semibold bg-linear-[109.6deg] from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%]",
  h2: "text-5xl tracking-tight leading-tight font-semibold bg-linear-[109.6deg] from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%]",
  h3: "text-3xl tracking-tight leading-tight font-semibold bg-linear-[106.01deg] from-heading-gradient-start from-[50.33%] to-heading-gradient-end to-[94.05%]",
  h4: "text-2xl tracking-tight leading-tight font-semibold bg-linear-[106.01deg] from-heading-gradient-start from-[50.33%] to-heading-gradient-end to-[94.05%]",
};

const Heading = ({
  as: Tag = "h1",
  children,
  className,
  ...props
}: HeadingProps) => {
  return (
    <Tag
      className={cn(
        "bg-clip-text text-transparent",
        headingStyles[Tag],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Heading;
