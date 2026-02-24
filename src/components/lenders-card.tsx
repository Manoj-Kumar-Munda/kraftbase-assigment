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
  <div className={cn("flex items-center sm:gap-4 gap-2", className)}>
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
      "rounded-3xl sm:rounded-4xl py-8 sm:py-15 pr-4 sm:pr-10 border-2 relative overflow-hidden border-black/5",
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
        "flex flex-col min-w-0 sm:gap-10 gap-6 overflow-hidden h-full pb-8 sm:pb-15 pt-8 sm:pt-15 px-4 sm:px-0 border-black/10 bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default LendersCard;
