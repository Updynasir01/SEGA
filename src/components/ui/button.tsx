import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-forest text-white hover:bg-teal",
        secondary:
          "border border-white/30 bg-transparent text-white hover:bg-white/10",
        outline:
          "border border-forest/20 bg-white text-forest hover:bg-soft",
        accent: "bg-amber text-forest hover:bg-[#e89200]",
        ghost: "text-forest hover:bg-soft",
      },
      size: {
        default: "min-h-11",
        sm: "min-h-9 px-4 text-sm",
        lg: "min-h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    icon?: string;
  };

export function Button({
  className,
  variant,
  size,
  type = "button",
  icon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      {icon ? <Icon name={icon} className="text-[18px]" /> : null}
    </button>
  );
}

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants> & {
    icon?: string;
  };

export function ButtonLink({
  className,
  variant,
  size,
  icon,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      {icon ? <Icon name={icon} className="text-[18px]" /> : null}
    </Link>
  );
}

export function PrimaryButton(props: ButtonLinkProps) {
  return <ButtonLink variant="accent" icon="arrow_forward" {...props} />;
}

export function SecondaryButton(props: ButtonLinkProps) {
  return <ButtonLink variant="outline" {...props} />;
}
