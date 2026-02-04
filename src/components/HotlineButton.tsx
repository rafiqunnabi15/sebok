import { Phone } from "lucide-react";

const HotlineButton = () => {
  return (
    <a
      href="tel:+8801XXX-XXXXXX"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 
                 emergency-gradient text-white font-semibold
                 px-5 py-4 rounded-full
                 hotline-shadow animate-pulse-gentle
                 transition-all duration-300
                 hover:scale-105 active:scale-95
                 md:bottom-8 md:right-8"
      aria-label="Doctor Sab Hotline"
    >
      <Phone className="w-6 h-6" />
      <span className="hidden sm:inline">ডক্টর সাব হটলাইন</span>
    </a>
  );
};

export default HotlineButton;
