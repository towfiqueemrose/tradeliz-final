// app/about/page.js
import Image from "next/image";
import { fetchDirectors } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  let directors = [];

  try {
    const directorsData = await fetchDirectors();
    
    if (directorsData) {
      if (Array.isArray(directorsData)) {
        directors = directorsData;
      } else if (directorsData.data && Array.isArray(directorsData.data)) {
        directors = directorsData.data;
      }
    }

    console.log("📊 Directors fetched:", directors);
  } catch (error) {
    console.error("❌ Error fetching directors:", error);
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 py-12 md:py-20 relative z-10">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Board of Directors
            </h1>
            <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
              Meet the visionary leaders behind TradeLiz - Your trusted partner in travel and visa services
            </h4>
          </div>
        </div>
      </section>

      {/* Directors Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {directors && directors.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {directors.map((director) => (
                <div key={director?.id || Math.random()} className="text-center group">
                  <div className="w-48 h-48 mx-auto mb-6 relative overflow-hidden rounded-full border-4 border-gray-200 group-hover:border-[#E91E63] transition-all duration-300">
                    {director?.image ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={director?.image ? director?.image : "/men.jpg"}
                          alt={director?.name || "Director"}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          sizes="192px"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#E91E63] to-[#db2864] flex items-center justify-center">
                        <span className="text-white text-5xl font-bold">
                          {director?.name?.charAt(0)?.toUpperCase() || "D"}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-[#E91E63] transition-colors">
                    {director?.name || "Unknown"}
                  </h3>
                  
                  <p className="text-[#E91E63] text-sm font-medium mb-4">
                    {director?.position || "Director"}
                  </p>

                  {/* Employee ID Badge */}
                  {director?.employee_id && (
                    <div className="mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        ID: {director.employee_id}
                      </span>
                    </div>
                  )}

                  {/* Experience Badge */}
                  {director?.experience_years && director.experience_years > 0 && (
                    <div className="mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {director.experience_years} years experience
                      </span>
                    </div>
                  )}

                  {/* Testimonial/Quote */}
                  {director?.testimonial && (
                    <p className="text-gray-600 text-sm leading-relaxed italic mb-4">
                      "{director.testimonial}"
                    </p>
                  )}

                  {/* Contact Info */}
                  <div className="space-y-2 text-sm">
                    {director?.email && (
                      <p className="text-gray-500">
                        <span className="inline-block w-5">✉️</span>
                        <a 
                          href={`mailto:${director.email}`}
                          className="hover:text-[#E91E63] transition-colors"
                        >
                          {director.email}
                        </a>
                      </p>
                    )}
                    {director?.phone && (
                      <p className="text-gray-500">
                        <span className="inline-block w-5">📞</span>
                        <a 
                          href={`tel:${director.phone}`}
                          className="hover:text-[#E91E63] transition-colors"
                        >
                          {director.phone}
                        </a>
                      </p>
                    )}
                  </div>

                  {/* Skills */}
                  {director?.skills && Array.isArray(director.skills) && director.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      {director.skills.slice(0, 3).map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-pink-50 text-[#E91E63] text-xs rounded-full font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {director.skills.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                          +{director.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            // ✅ Empty State - No Directors Found
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-6">
                <svg 
                  className="w-12 h-12 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No Directors Available
              </h3>
              <p className="text-gray-600 mb-6">
                Our board of directors information will be available soon.
              </p>
              <p className="text-sm text-gray-500">
                Please check back later or contact us for more information.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Optional: Company Stats Section - Only show if directors exist */}
      {directors && directors.length > 0 && (
        <section className="py-12 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-[#E91E63] mb-2">
                  {directors.length}
                </div>
                <div className="text-sm text-gray-600">Board Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E91E63] mb-2">
                  {directors.reduce((sum, d) => sum + (Number(d?.experience_years) || 0), 0)}+
                </div>
                <div className="text-sm text-gray-600">Years Combined Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E91E63] mb-2">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E91E63] mb-2">15+</div>
                <div className="text-sm text-gray-600">Years in Business</div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}