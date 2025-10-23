// app/components/Navbar.jsx
import Image from "next/image";
import Link from "next/link";
import { fetchCompanies } from "@/lib/api";
import NavbarClient from "./Navbar/NavbarClient";

export default async function Navbar() {
  // Server-side data fetching
  const companies = await fetchCompanies();
  const company = companies[0];
  console.log("📊 Companies:", companies);

  return (
    <header className="w-full bg-gradient-to-r from-slate-50 to-gray-100">
      {/* Top Section */}
      <div className="backdrop-blur-sm bg-white/90 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-6 py-2">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Link href="/" className="relative">
              <img src={`${company.logo}?v=${Date.now()}`} className="w-12 h-12" />

              </Link>
            </div>

            {/* Contact Info */}
            <div className="hidden md:flex items-center space-x-8 text-sm">
              <div className="group flex items-center space-x-2 text-slate-600 hover:text-[#E91E63] transition-all duration-300">
                <span className="text-lg">📞</span>
                <a
                  href={`tel:${company?.phone || "+8801671777774"}`}
                  className="font-medium group-hover:underline decoration-2 underline-offset-4"
                >
                  {company?.phone || "+8801671777774"}
                </a>
              </div>

              <div className="group flex items-center space-x-2 text-slate-600 hover:text-[#E91E63] transition-all duration-300">
                <span className="text-lg">✉️</span>
                <a
                  href={`mailto:${company?.email || "info@tradeliz.com"}`}
                  className="font-medium group-hover:underline decoration-2 underline-offset-4"
                >
                  {company?.email || "info@tradeliz.com"}
                </a>
              </div>

              <Link
                href="/contact"
                className="relative inline-flex items-center px-5 py-2 bg-gradient-to-r from-[#E91E63] to-[#db2864] text-white font-semibold rounded-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 group overflow-hidden"
              >
                <span className="relative z-10">CONTACT US</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar Menu */}
      <NavbarClient />
    </header>
  );
}
