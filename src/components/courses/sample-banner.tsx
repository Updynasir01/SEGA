import { Icon } from "@/components/ui/icon";

export function SampleBanner() {
  return (
    <div className="flex gap-3 rounded-xl border border-amber/40 bg-[#fff8e8] px-4 py-3 text-sm leading-6 text-ink">
      <Icon name="info" className="mt-0.5 text-[20px] text-amber" />
      <p>
        Development sample courses are shown because the live catalogue is not
        connected yet. These records are not confirmed SEGA offerings, enrolments,
        or institutional statistics.
      </p>
    </div>
  );
}
