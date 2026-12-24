import { WhatsAppIcon } from "./ui/Icons";
import { getWhatsappLink, getMessage } from "@/lib/site-utils";

export default function FloatButtons({ site }) {
  return (
    <a
      href={getWhatsappLink(site, getMessage(site, "book"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.8)] transition hover:scale-110"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40 motion-reduce:hidden" />
      <WhatsAppIcon className="relative h-8 w-8" />
    </a>
  );
}
