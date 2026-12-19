import { cn } from "@/lib/utils";

type LoadingStateProps = {
  label?: string;
  className?: string;
};

export function LoadingState({
  label = "Loading",
  className,
}: LoadingStateProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 py-16 text-muted", className)}
      role="status"
      aria-live="polite"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-forest" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
