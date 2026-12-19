import { cn } from "@/lib/utils";

type IconProps = {
  name: string;
  className?: string;
  label?: string;
};

export function Icon({ name, className, label }: IconProps) {
  return (
    <span
      className={cn("material-symbols-rounded text-[22px] leading-none", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      {name}
    </span>
  );
}
