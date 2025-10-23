import { fetchEmployees } from "@/lib/api";
import { Briefcase, Mail } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProfessionalTeamPage() {
  let teamMembers = [];
  
  try {
    teamMembers = await fetchEmployees();
  } catch (error) {
    console.error("Error fetching employees:", error);
    teamMembers = [];
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Team Description */}
      <div className="max-w-6xl mx-auto px-6 py-12 text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">About Our Professional Team</h2>
        <p className="text-gray-600 text-pretty text-lg leading-relaxed">
          At Tradeliz Limited, our professional team is the backbone of our
          success. Each member brings specialized knowledge, extensive
          experience, and a commitment to excellence. From visa processing to
          tour package management, we ensure that every client receives
          seamless service, timely guidance, and personalized support.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          Our dedicated experts collaborate closely to understand client needs,
          streamline operations, and deliver results with utmost precision. By
          combining expertise with passion, our team ensures every journey,
          both professional and personal, is handled with care and efficiency.
        </p>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* No Team Members Message */}
        {(!teamMembers || teamMembers.length === 0) && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">No Team Members Found</h3>
              <p className="text-gray-500">
                Our team information is currently being updated. Please check back later.
              </p>
            </div>
          </div>
        )}

        {/* Team Members Grid */}
        {teamMembers && teamMembers.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={member.id || i}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300"
              >
                {/* Safe Image Handling without onError */}
                <img
                  src={member?.image ? member.image : "/men.jpg"}
                  alt={member.name || "Team Member"}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800">
                    {member.name || "Unnamed Member"}
                  </h3>
                  <p className="text-blue-600 font-medium flex items-center justify-center gap-2 mt-1">
                    <Briefcase className="w-4 h-4" /> 
                    {member.position || "Team Member"}
                  </p>
                  {member.email && (
                    <div className="flex justify-center gap-4 mt-4">
                      <a
                        href={`mailto:${member.email}`}
                        className="text-gray-500 hover:text-rose-600 transition"
                      >
                        <div className="flex items-center gap-2">
                        <Mail className="w-5 h-5" />
                        <p className="text-gray-500 hover:text-rose-600 transition text-sm">
                          {member.email}
                        </p>
                        </div>
                        
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}