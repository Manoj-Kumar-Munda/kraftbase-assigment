import Heading from "./heading";
import { cn } from "../lib/utils";
import type React from "react";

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
}) => <p className={cn("text-2xl text-muted", className)}>{children}</p>;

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
