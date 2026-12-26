import { ExternalLink, MapPin } from "lucide-react";
import { CONTACT_MAP_LINK, CONTACT_MAP_QUERY } from "@/lib/contact";

const encodedQuery = encodeURIComponent(CONTACT_MAP_QUERY);
const embedUrl = `https://www.google.com/maps?q=${encodedQuery}&z=15&output=embed`;

export function LocationMap({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_8px_24px_rgba(30,58,47,0.04)] ${className}`}
    >
      <iframe
        title="Betasoft.lk location on Google Maps"
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-48 w-full border-0 sm:h-56"
      />
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
        <span className="flex items-center gap-2 font-semibold text-[#1e3a2f]">
          <MapPin className="h-4 w-4 text-[#f0492e]" aria-hidden="true" />
          Find us here
        </span>
        <a
          href={CONTACT_MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#1e3a2f] underline underline-offset-2 hover:text-[#f0492e]"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
