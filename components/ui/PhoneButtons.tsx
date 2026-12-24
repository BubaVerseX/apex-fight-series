import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/** Big, thumb-friendly tel: buttons for every gym phone number. */
export default function PhoneButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center ${className}`}>
      {siteConfig.phones.map((p, i) => (
        <a
          key={p.tel}
          href={`tel:${p.tel}`}
          className={`btn-angular min-h-12 whitespace-nowrap ${i === 0 ? "btn-angular-primary" : "btn-angular-outline"}`}
        >
          <Phone className="h-4 w-4" />
          {p.display}
        </a>
      ))}
    </div>
  );
}
