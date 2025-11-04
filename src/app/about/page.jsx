import { fetchCompanies, fetchDirectors } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  // 🚀 Fetch both APIs in parallel
  const [companiesResponse, directorsResponse] = await Promise.all([
    fetchCompanies(),
    fetchDirectors(),
  ]);

  // ✅ Handle company data (single company)
  const companies = companiesResponse?.data || [];
  const company = companies.length > 0 ? companies[0] : null;

  // ✅ Handle directors
  const directors = directorsResponse?.data || [];
  const directorNames =
    directors?.length > 0
      ? directors
          .filter((d) => d.position?.toLowerCase() === "director")
          .map((d) => d.name)
      : [];

  // ✅ Fallback data if API has no directors
  const fallbackNames = [
    "MD Mohiuddin",
    "MD Ashik Uddin Chowdhury",
    "Abdullah Saad",
    "Atikuzzaman",
  ];

  const displayNames =
    directorNames.length > 0 ? directorNames : fallbackNames;

  return (
    <div className="min-h-screen text-gray-900">
      {/* Hero Section */}
      <section className="relative py-12">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <div className="inline-block px-6 py-3 bg-[#E91E63] text-white text-sm font-medium tracking-wider mb-8">
            ESTABLISHED JULY 2025
          </div>
          <h1 className="text-5xl md:text-6xl font-light mb-8 text-gray-800">
            About{" "}
            <span className="font-normal text-gray-900">
              {company?.name || "Tradeliz"}
            </span>
          </h1>
          <div className="w-32 h-0.5 bg-[#E91E63] mx-auto mb-12"></div>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Founded in Dhaka by visionary leaders {displayNames.join(", ")},{" "}
            {company?.name || "Tradeliz"} represents excellence in Visa services,
            air ticketing, and comprehensive travel solutions.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="relative">
              <div className="border-l-4 border-[#E91E63] pl-8 py-2 mb-6">
                <h2 className="text-3xl font-normal text-gray-800 tracking-tight">
                  Our Mission
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-justify text-lg">
                {company?.mission
                  ? company.mission
                  : "Our mission is to provide exceptional services with dedication, integrity, and a commitment to excellence, helping our clients achieve their goals and succeed in their endeavors."}
              </p>
              <div className="mt-8 pt-6 border-t border-[#E91E63]">
                <div className="flex gap-4 text-sm text-gray-500">
                  <span className="bg-gray-50 px-3 py-1 rounded">
                    Excellence
                  </span>
                  <span className="bg-gray-50 px-3 py-1 rounded">
                    Integrity
                  </span>
                  <span className="bg-gray-50 px-3 py-1 rounded">
                    Development
                  </span>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="relative">
              <div className="border-l-4 border-[#E91E63] pl-8 py-2 mb-6">
                <h2 className="text-3xl font-normal text-gray-800 tracking-tight">
                  Our Vision
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-justify text-lg">
                {company?.vision
                  ? company.vision
                  : "Our vision is to create innovative solutions and provide world-class services, ensuring sustainable growth, client satisfaction, and long-term impact in every project we undertake."}
              </p>
              <div className="mt-8 pt-6 border-t border-[#E91E63]">
                <div className="flex gap-4 text-sm text-gray-500">
                  <span className="bg-gray-50 px-3 py-1 rounded">
                    Innovation
                  </span>
                  <span className="bg-gray-50 px-3 py-1 rounded">Trust</span>
                  <span className="bg-gray-50 px-3 py-1 rounded">
                    Excellence
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Principles */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-4xl font-normal mb-6 text-gray-800">
              Our Foundation
            </h2>
            <div className="w-24 h-0.5 bg-[#E91E63] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Values */}
            <div className="bg-white p-10 border border-gray-200 hover:border-gray-300 transition-colors duration-300">
              <div className="mb-8">
                <div className="w-12 h-0.5 bg-[#E91E63] mb-4"></div>
                <h3 className="text-2xl font-normal text-gray-800 mb-4">
                  Core Values
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                We cultivate a culture built on honesty, integrity, and mutual
                respect—ensuring every client and partner receives unparalleled
                support and service excellence. Our values are the compass that
                guides every decision and interaction.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Honesty and transparency in all dealings
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Respect for diverse perspectives
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Commitment to client success
                </li>
              </ul>
            </div>

            {/* Principles */}
            <div className="bg-white p-10 border border-gray-200 hover:border-gray-300 transition-colors duration-300">
              <div className="mb-8">
                <div className="w-12 h-0.5 bg-[#E91E63] mb-4"></div>
                <h3 className="text-2xl font-normal text-gray-800 mb-4">
                  Business Principles
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our strategic framework adheres to the highest corporate
                standards, with every team member embracing our Code of Business
                Principles—making our reputation as valuable as our people and
                services.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Ethical business practices
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Professional excellence
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                  Sustainable growth focus
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12">
              <h2 className="text-4xl font-normal mb-6 text-gray-800">
                Our Promise
              </h2>
              <div className="w-20 h-0.5 bg-[#E91E63] mx-auto"></div>
            </div>
            <blockquote className="text-md md:text-xl font-light text-gray-700 leading-relaxed mb-8 italic">
              "Excellence in service isn't just our goal—it's our commitment to
              every client's journey. We believe in building relationships that
              transcend transactions and create lasting value."
            </blockquote>
            <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-gray-600 text-lg">
                — Tradeliz Leadership Team —
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
