type ProjectPreviewProps = {
  title: string;
  location: string;
  area: string;
  packageType: string;
  index: number;
};

export function ProjectPreview({
  title,
  location,
  area,
  packageType,
  index,
}: ProjectPreviewProps) {
  const palettes = [
    { sky: "#13223f", skyAlt: "#203563", glow: "#f5a623", house: "#fff2dd", roof: "#e8720c" },
    { sky: "#1c2942", skyAlt: "#3c5277", glow: "#f59e0b", house: "#fef6ec", roof: "#f97316" },
    { sky: "#152640", skyAlt: "#26406b", glow: "#fb923c", house: "#fff8f0", roof: "#eab308" },
  ][index % 3];

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/10">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 15% 20%, ${palettes.glow}55 0%, transparent 22%), linear-gradient(140deg, ${palettes.sky} 0%, ${palettes.skyAlt} 56%, #0c1629 100%)`,
        }}
      />
      <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect x="0" y="226" width="400" height="74" fill="rgba(11,22,41,0.66)" />
        <path d="M82 214h234v10H82z" fill="rgba(255,255,255,0.08)" />
        <path d="M80 214 171 142h136l35 30v52H80Z" fill={palettes.house} opacity="0.96" />
        <path d="m70 214 118-92 113 1 53 40-8 11-46-33-107 1-101 79Z" fill={palettes.roof} />
        <rect x="115" y="171" width="63" height="43" rx="6" fill="rgba(26,43,74,0.08)" />
        <rect x="250" y="171" width="47" height="43" rx="6" fill="rgba(26,43,74,0.08)" />
        <rect x="190" y="164" width="44" height="50" rx="6" fill="rgba(26,43,74,0.12)" />
        <path d="M294 147h18v23h-18z" fill="rgba(255,255,255,0.42)" />
        <circle cx="336" cy="225" r="14" fill="rgba(245,166,35,0.12)" />
        <circle cx="59" cy="231" r="18" fill="rgba(245,166,35,0.12)" />
      </svg>
      <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
        {location}
      </div>
      <div className="absolute inset-x-4 bottom-4 rounded-[22px] border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-md">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">{packageType}</p>
        <div className="mt-1 flex items-end justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-white">{title}</p>
            <p className="text-sm text-white/70">{area}</p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">Готовый объект</span>
        </div>
      </div>
    </div>
  );
}
