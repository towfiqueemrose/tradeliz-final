"use client";

import { Menu, X } from "lucide-react";

export default function MobileMenuButton({ mobileMenu, setMobileMenu }) {
  return (
    <button
      onClick={() => setMobileMenu(!mobileMenu)}
      className="fixed top-5 right-5 z-50 p-3 bg-gradient-to-r from-[#E91E63] to-[#db2864] text-white rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 md:hidden"
    >
      {mobileMenu ? <X size={24} /> : <Menu size={24} />}
    </button>
  );
}
