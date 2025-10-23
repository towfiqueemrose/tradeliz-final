"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Plus } from "lucide-react";
import { menuItems } from "@/Data/data";

export default function NavbarClient() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const toggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  return (
    <nav className="relative bg-white shadow-lg border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Menu */}
        <ul className="hidden md:flex justify-center text-sm font-semibold">
          {menuItems.map((item, i) => (
            <li key={i} className="relative group">
              <Link
                href={item.href}
                className="flex items-center space-x-2 py-5 px-6 text-slate-700 relative overflow-hidden group/link transition-colors duration-300"
              >
                <div className="absolute bottom-0 left-1/2 w-0 h-1 bg-gradient-to-r from-[#E91E63] to-purple-500 transition-all duration-300 group-hover:w-full group-hover:left-0 rounded-full"></div>
                <span className="relative z-10 group-hover:text-[#E91E63] transition-colors duration-300">
                  {item.name}
                </span>
                {item.submenu && (
                  <ChevronDown
                    size={16}
                    className="relative z-10 transition-all duration-300 group-hover:text-[#E91E63] group-hover:rotate-180"
                  />
                )}
              </Link>

              {/* Desktop Submenu */}
              {item.submenu && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 min-w-60">
                    <ul className="space-y-2">
                      {item.submenu.map((sub, j) => (
                        <li key={j}>
                          <Link
                            href={sub.href}
                            className="block px-4 py-2 text-slate-600 hover:bg-gray-100 rounded-md transition"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out ${
          mobileMenu ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="bg-gradient-to-br from-slate-50 to-pink-50 px-2 py-3">
          {menuItems.map((item, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <div className="flex justify-between items-center bg-white rounded-2xl shadow-sm px-4 py-2 hover:shadow-md transition-shadow duration-300">
                <Link
                  href={item.href}
                  className="flex-1 text-slate-700 font-semibold hover:text-[#E91E63] transition-colors duration-300"
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <button
                    onClick={() => toggleSubmenu(i)}
                    className="p-2 bg-gradient-to-r from-[#E91E63] to-purple-500 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    <Plus
                      size={16}
                      className={`transition-transform duration-300 ${
                        openSubmenu === i ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Mobile Submenu */}
              {item.submenu && (
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openSubmenu === i
                      ? "max-h-96 mt-3 opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <ul className="bg-white/80 rounded-2xl p-2 ml-4 space-y-1 backdrop-blur-sm border border-pink-100">
                    {item.submenu.map((sub, j) => (
                      <li key={j}>
                        <Link
                          href={sub.href}
                          className="block px-4 py-2 text-slate-600 hover:text-[#E91E63] hover:bg-gray-100 rounded-md transition"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Mobile Button */}
      <div className="md:hidden">
        <MobileMenuButton
          mobileMenu={mobileMenu}
          setMobileMenu={setMobileMenu}
        />
      </div>
    </nav>
  );
}

// Import this at the top
import MobileMenuButton from "./ButtonNavbar";
