import Heading from "./heading";
import { cn } from "../lib/utils";
import type React from "react";
import BodyText from "./body-text";

export const CardHeader = ({
  className,
  cardTitle,
  icon,
}: {
  className?: string;
  cardTitle: string;
  icon?: React.ReactNode;
}) => (
  <div className={cn("flex items-center gap-4", className)}>
    {icon}
    <Heading as="h3">{cardTitle}</Heading>
  </div>
);

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => <BodyText className={`font-normal ${className}`}>{children}</BodyText>;

export const CardContent = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={cn(
      "rounded-4xl py-15 pr-10 border-2 relative overflow-hidden border-black/5",
      className,
    )}
  >
    {children}
  </div>
);

const LendersCard = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col min-w-0 gap-10 overflow-hidden h-full pb-15 pt-15 border-black/10 bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default LendersCard;
