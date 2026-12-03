import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary/destructive: ink border + hard offset shadow that lifts on hover
        // and drops flat when pressed.
        default:
          "border border-ink bg-primary text-primary-foreground shadow-hard-xs hover:-translate-y-px hover:brightness-95 hover:shadow-hard-sm active:translate-y-0 active:shadow-none",
        destructive:
          "border border-ink bg-destructive text-destructive-foreground shadow-hard-xs hover:-translate-y-px hover:brightness-95 hover:shadow-hard-sm active:translate-y-0 active:shadow-none",
        outline:
          "border border-border bg-card text-foreground shadow-soft hover:-translate-y-px hover:border-foreground/30 hover:bg-background hover:shadow-hard-xs active:translate-y-0 active:shadow-none",
        secondary:
          "border border-border bg-secondary text-secondary-foreground hover:border-foreground/30 hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[38px] px-3.5 [&_svg]:size-4",
        sm: "h-[30px] px-2.5 text-xs [&_svg]:size-3.5",
        lg: "h-11 px-6 [&_svg]:size-4",
        icon: "h-10 w-10 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
