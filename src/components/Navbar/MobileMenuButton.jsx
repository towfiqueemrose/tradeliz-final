import { Menu } from "lucide-react";

export default function MobileMenuButton({ mobileMenu, setMobileMenu }) {
  return (
    <button
      onClick={() => setMobileMenu(!mobileMenu)}
      className="p-2 bg-gradient-to-r from-[#E91E63] to-purple-500 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
    >
      {mobileMenu ? (
        <span className="text-xl">✕</span>
      ) : (
        <Menu size={20} />
      )}
    </button>
  );
}
