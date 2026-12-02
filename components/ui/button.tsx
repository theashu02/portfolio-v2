import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[4px] border border-transparent px-5 text-sm font-medium tracking-tight whitespace-nowrap transition-colors duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:opacity-85 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-ring [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:opacity-90",
        outline:
          "border-border bg-surface text-foreground hover:border-primary hover:text-primary",
        ghost:
          "bg-transparent text-foreground hover:bg-surface hover:text-primary",
        link: "h-11 rounded-none px-0 text-foreground hover:text-primary",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-11 px-4",
        lg: "h-11 px-6",
        icon: "size-11 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
