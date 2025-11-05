"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Plus, X } from "lucide-react"; // Menu আইকন ইমপোর্ট করা হলো
import { menuItems } from "@/Data/data";

export default function NavbarClient() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const toggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  return (
    <>
      {/* Mobile Menu */}
      <div
        className={`fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-sm px-2 py-3 z-50 md:hidden transition-all duration-300 ease-in-out ${
          mobileMenu ? "opacity-100 max-h-[80vh]" : "opacity-0 max-h-0"
        } overflow-y-auto`}
      >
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
                  {openSubmenu === i ? <X size={16} /> : <Plus size={16} />}
                </button>
              )}
            </div>
            {/* Mobile Submenu */}
            {item.submenu && (
              <div
                className={`transition-all duration-300 ease-in-out ${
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

      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="p-2 bg-gradient-to-r from-[#E91E63] to-purple-500 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />} {/* হ্যামবার্গার মেনু আইকন */}
        </button>
      </div>
    </>
  );
}
