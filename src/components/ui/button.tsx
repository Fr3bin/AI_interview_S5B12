import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sur-copper focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-sur-copper text-white hover:bg-sur-copper-dark shadow-md shadow-sur-copper/20 hover:shadow-lg hover:shadow-sur-copper/30",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline:
          "border-2 border-sur-border bg-sur-paper hover:bg-sur-cream text-sur-ink",
        secondary: "bg-sur-slate-light text-sur-cream hover:bg-sur-slate",
        ghost: "hover:bg-sur-cream text-sur-ink",
        link: "text-sur-copper underline-offset-4 hover:underline",
        success: "bg-sur-mint-dim text-white hover:bg-sur-mint",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
