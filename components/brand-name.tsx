type BrandNameProps = {
  className?: string;
  tone?: "default" | "onDark";
};

export function BrandName({ className = "", tone = "default" }: BrandNameProps) {
  const softClass = tone === "onDark" ? "text-[#efe9dd]" : "text-[#1e3a2f]";
  const lkClass = tone === "onDark" ? "text-[#efe9dd]" : "text-[#1e3a2f]";

  return (
    <span className={className}>
      <span className="text-[#f0492e]">Beta</span>
      <span className={softClass}>soft</span>
      <span className={lkClass}>LK</span>
    </span>
  );
}
