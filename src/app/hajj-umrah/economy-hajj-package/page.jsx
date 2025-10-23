import Image from "next/image";
import { fetchPackageBySlug } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function EconomyHajjPage() {
  const slug = "economy-hajj-package";

  const packageData = await fetchPackageBySlug(slug);

  if (!packageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-xl">
          Failed to load package details 😢
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 py-8 md:py-20 relative z-10">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              {packageData.name || "Economy Hajj Package"}
            </h1>
            <h4 className="text-xl md:text-2xl text-gray-300 text-center">
              Affordable Hajj with essential facilities and guided support
            </h4>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-10 max-w-7xl">
        {/* Introduction */}
        <section className="mb-15">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {packageData.description ||
                  "The Economy Package is specially designed for pilgrims who want to perform Hajj at a minimum cost while ensuring the basic services required for a smooth journey."}
              </p>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={packageData.image || "/baitul-haram.webp"}
                alt={packageData.name || "Economy Hotel Bed"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Package Details */}
        {packageData.package_details && (
          <section className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Package Details
              </h2>
              <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packageData.package_details.map((detail, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl border-l-4 border-[#E91E63]"
                >
                  <div className="text-xl font-bold text-gray-900">
                    {detail}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Benefits */}
        <section className="mb-6">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Exclusive Benefits
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="max-w-7xl mx-auto">
            <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 text-lg text-gray-700">
              {(
                packageData.benefits || [
                  "5-star hotels near Haram",
                  "Business class flights included",
                  "Daily gourmet dining service",
                  "Private luxury transportation",
                  "Personal guide and assistant",
                  "Priority VIP access everywhere",
                  "Spacious deluxe suite rooms",
                  "Spa and wellness facilities",
                  "Professional photo coverage",
                  "Premium Hajj essentials kit",
                  "Comprehensive insurance plan",
                  "24/7 concierge support",
                ]
              ).map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-white px-5 py-3 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-green-600 text-xl">✔️</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
