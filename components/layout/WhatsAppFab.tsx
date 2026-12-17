import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/site";

/**
 * Floating "chat on WhatsApp" button. The site-wide one hides itself on
 * product pages (which carry a sticky buy bar marked data-buybar) and the
 * product page renders its own, raised above the bar, with a product-specific
 * greeting.
 */
export function WhatsAppFab({
  message = "Hi Euphora! I’d love to know more about your jewellery.",
  raised = false,
}: {
  message?: string;
  raised?: boolean;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className={`fixed right-5 z-45 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-whatsapp shadow-[0_10px_26px_rgba(31,122,77,.35)] transition-[bottom] duration-300 hover:bg-whatsapp-dark ${
        raised ? "bottom-28" : "bottom-[22px] [body:has([data-buybar])_&]:hidden"
      }`}
    >
      <WhatsAppIcon />
    </a>
  );
}
