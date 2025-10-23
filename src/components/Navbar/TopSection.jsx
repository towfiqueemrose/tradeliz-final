import Link from "next/link";
import Image from "next/image";

// এটি একটি সার্ভার কম্পোনেন্ট (ডিফল্ট)
export default function NavbarTop({ company }) {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <div className="relative">
          <Link href="/">
            <Image
              src={
                company?.logo
                  ? company.logo // সরাসরি Cloudinary URL ব্যবহার
                  : "/placeholder.png"
              }
              alt="Logo"
              width={60}
              height={60}
            />
          </Link>
        </div>
      </div>

      {/* Contact Info - শুধুমাত্র বড় স্ক্রিনে দেখা যাবে */}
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
    </>
  );
}