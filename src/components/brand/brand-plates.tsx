const plates = [
  {
    share: "60%",
    name: "Neutral",
    role: "Canvas",
    detail: "White and soft stone carry reading space, forms, and course cards.",
    swatches: [
      { name: "White", hex: "#FFFFFF", className: "bg-white text-forest border border-line" },
      { name: "Soft", hex: "#F5F7F6", className: "bg-soft text-forest border border-line" },
    ],
  },
  {
    share: "30%",
    name: "Forest",
    role: "Structure",
    detail: "Deep teal from the SEGA mark builds headers, heroes, and institutional bands.",
    swatches: [
      { name: "Forest", hex: "#004B44", className: "bg-forest text-white" },
      { name: "Climate", hex: "#0D9D5B", className: "bg-climate text-white" },
    ],
  },
  {
    share: "10%",
    name: "Amber",
    role: "Accent",
    detail: "The amber square is reserved for action, emphasis, and key calls to learning.",
    swatches: [
      { name: "Amber", hex: "#FF9F01", className: "bg-amber text-forest" },
    ],
  },
] as const;

export function BrandPlates() {
  return (
    <div className="grid gap-4 lg:grid-cols-[6fr_3fr_1.4fr]">
      {plates.map((plate) => (
        <article
          key={plate.name}
          className="overflow-hidden rounded-xl border border-line bg-white"
        >
          <div className="grid grid-cols-2">
            {plate.swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className={`flex min-h-28 flex-col justify-end p-4 ${swatch.className} ${
                  plate.swatches.length === 1 ? "col-span-2" : ""
                }`}
              >
                <p className="text-sm font-semibold">{swatch.name}</p>
                <p className="text-xs opacity-80">{swatch.hex}</p>
              </div>
            ))}
          </div>
          <div className="p-5">
            <p className="text-sm font-semibold tracking-[0.16em] text-amber uppercase">
              {plate.share} · {plate.role}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{plate.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{plate.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
