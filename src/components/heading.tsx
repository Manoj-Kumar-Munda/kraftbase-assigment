import { type HTMLAttributes } from "react";
import { cn } from "../lib/utils";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4";
  children: React.ReactNode;
};

const headingStyles = {
  h1: "text-4xl sm:text-6xl lg:text-8xl leading-tight font-semibold bg-linear-[109.6deg] from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%]",
  h2: "text-2xl sm:text-3xl lg:text-[3.125rem] tracking-tight leading-tight font-semibold bg-linear-[109.6deg] from-heading-gradient-start from-[52.82%] to-heading-gradient-end to-[103.54%]",
  h3: "text-xl sm:text-3xl lg:text-[2.5rem] tracking-tight leading-tight font-semibold bg-linear-[106.01deg] from-heading-gradient-start from-[50.33%] to-heading-gradient-end to-[94.05%]",
  h4: "text-xl sm:text-2xl lg:text-4xl tracking-tight leading-tight font-semibold bg-linear-[106.01deg] from-heading-gradient-start from-[50.33%] to-heading-gradient-end to-[94.05%]",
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
        "bg-clip-text text-transparent text-pretty -tracking-[5%]",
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
