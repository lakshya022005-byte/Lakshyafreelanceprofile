import { cn } from "@/lib/utils";
import { MotionProps } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "gray" | "dark";
}

export function Section({ 
  children, 
  id, 
  className, 
  background = "white",
  ...props 
}: SectionProps) {
  const bgColors = {
    white: "bg-background",
    gray: "bg-muted/30",
    dark: "bg-primary text-primary-foreground",
  };

  return (
    <section 
      id={id} 
      className={cn(
        "py-16 md:py-24 px-4 md:px-8 w-full",
        bgColors[background],
        className
      )}
      {...props}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
}

export const fadeIn: MotionProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const staggerContainerVariants = {
  initial: {},
  whileInView: { 
    transition: { staggerChildren: 0.1 } 
  }
};
