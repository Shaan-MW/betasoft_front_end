const items = [
  {
    logo: "💳",
    label: "PayHere · Visa/Master · Bank slip · LankaQR",
    nowrap: true,
  },
  {
    logo: "🌐",
    label: "Sinhala · Tamil · English",
    nowrap: true,
  },
  {
    logo: "🎓",
    label: "Certificates",
    nowrap: false,
  },
  {
    logo: "📱",
    label: "Mobile friendly",
    nowrap: false,
  },
];

export function TrustStrip() {
  return (
    <section className="bg-[#efe9dd]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {items.map((item) => (
            <div key={item.label} className="flex min-w-0 items-center justify-center gap-2.5">
              <span className="text-xl leading-none" aria-hidden="true">
                {item.logo}
              </span>
              <p
                className={`text-sm font-semibold leading-snug text-[#1e3a2f]/55 ${
                  item.nowrap ? "whitespace-nowrap" : ""
                }`}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <hr className="w-full border-0 border-t border-[#e4ddd0]" />
    </section>
  );
}
