import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '910000000000'; // TODO: replace with the client's real WhatsApp business number
const DEFAULT_MESSAGE = "Hi THE DIGMAK team, I'd like to talk about growing my brand.";

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-2 right-2 z-40 flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366]
        text-white shadow-soft-lg transition-transform duration-200 hover:scale-110 sm:bottom-3 sm:right-3 sm:h-8 sm:w-8"
    >
      <MessageCircle size={26} fill="white" className="text-[#25D366]" />
    </a>
  );
}
