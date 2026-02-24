import React from "react";
import { cn } from "../lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
  return (
    <div className={cn("w-full max-w-8xl mx-auto px-4 xl:px-8 8xl:px-20 ", className)}>
      {children}
    </div>
  );
};

export default Container;
