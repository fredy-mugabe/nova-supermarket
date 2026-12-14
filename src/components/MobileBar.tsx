import Link from "next/link";
import Icon from "./Icons";
import { SITE } from "@/lib/site";

// Sticky quick-action bar, phones only
export default function MobileBar() {
  const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello NOVA, I would like to place an order.")}`;
  const item = "flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-semibold";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 glass-dark rounded-t-3xl pb-[env(safe-area-inset-bottom)] text-white md:hidden">
      <div className="mx-auto flex max-w-md items-stretch">
        <a href={tel} className={item}><Icon name="phone" className="h-5 w-5" />Call</a>
        <a href={wa} target="_blank" rel="noreferrer" className={`${item} text-[#ff6a13]`}><Icon name="chat" className="h-5 w-5" />WhatsApp</a>
        <Link href="/products" className={item}><Icon name="cart" className="h-5 w-5" />Shop</Link>
        <Link href="/contact" className={item}><Icon name="pin" className="h-5 w-5" />Visit</Link>
      </div>
    </nav>
  );
}
