import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow hover:shadow-[0_0_50px_hsl(120_100%_50%/0.5)] border border-primary/50",
        hero: "bg-gradient-primary text-background font-semibold shadow-glow hover:shadow-[0_0_60px_hsl(120_100%_50%/0.6)] transform hover:scale-105 border border-primary/30",
        secondary: "bg-gradient-secondary text-background shadow-soft hover:shadow-glow transform hover:scale-105 border border-primary/20",
        accent: "bg-gradient-accent text-background shadow-soft hover:shadow-glow transform hover:scale-105 border border-accent/20",
        outline: "border-2 border-primary bg-transparent hover:bg-primary/10 text-primary hover:shadow-glow",
        ghost: "hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_30px_hsl(120_100%_50%/0.3)]",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary/80",
        floating: "bg-gradient-primary text-background rounded-full shadow-[0_0_40px_hsl(120_100%_50%/0.5)] animate-pulse-glow hover:animate-none hover:shadow-[0_0_60px_hsl(120_100%_50%/0.7)] transform hover:scale-110 border border-primary/50",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 rounded-lg px-4",
        lg: "h-12 rounded-2xl px-8 text-base",
        xl: "h-14 rounded-2xl px-10 text-lg",
        icon: "h-10 w-10",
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
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
