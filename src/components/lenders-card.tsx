import UserCard1 from "../assets/user-1.png";
import UserCard2 from "../assets/user-3.png";
import UserCard3 from "../assets/user-4.png";
import GroupIcon from "../assets/user-group.svg?react";
import Heading from "./heading";
import { cn } from "../lib/utils";
import type React from "react";

export const CardHeader = ({
  cardTitle,
  icon,
}: {
  cardTitle: string;
  icon?: React.ReactNode;
}) => (
  <div className="flex items-center gap-4">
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

interface LendersCardProps {
  className?: string;
  cardTitle: string;
  cardDescription: React.ReactNode;
  children?: React.ReactNode;
}

const LendersCard = ({
  className,
  cardTitle,
  cardDescription,
  children,
}: LendersCardProps) => {
  return (
    <div
      className={cn(
        "flex flex-col min-w-0 gap-10 overflow-hidden max-w-fit pb-15 pt-15 border-black/10 ",
        className,
      )}
    >
      <div className="flex flex-col gap-6 text-start">
        <CardHeader
          cardTitle={cardTitle}
          icon={<GroupIcon className="size-9.5" />}
        />

        <CardDescription>
          {cardDescription}
          <br /> ensuring user-friendly experience tailored to their needs
        </CardDescription>
      </div>

      <CardContent>{children}</CardContent>
    </div>
  );
};

export default LendersCard;
