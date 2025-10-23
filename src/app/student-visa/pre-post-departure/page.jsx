export default async function PrePostDeparturePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="container mx-auto px-6 py-20 max-w-6xl">
        
        {/* Pre-Departure Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Pre-Departure Services
            </h2>
            <div className="mx-auto w-24 h-1 bg-gradient-to-r from-[#E91E63] to-purple-500 rounded"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-relaxed">
              From documentation to university enrollment, we provide end-to-end guidance 
              so your departure journey starts without stress.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                title: "Documentation Assistance",
                desc: "We help you prepare and organize all necessary documents for your departure.",
                items: [
                  "Travel document verification",
                  "Insurance and health requirements",
                  "Financial documentation support",
                  "Vaccination certificates",
                ],
              },
              {
                title: "Travel & Accommodation",
                desc: "Complete guidance on travel arrangements and initial accommodation setup.",
                items: [
                  "Flight booking assistance",
                  "Airport pickup arrangements",
                  "Temporary accommodation guidance",
                  "Local area orientation",
                ],
              },
              {
                title: "Pre-Departure Briefing",
                desc: "Comprehensive orientation sessions to prepare you for life abroad.",
                items: [
                  "Cultural orientation sessions",
                  "Banking and financial guidance",
                  "Essential packing checklist",
                  "Emergency contact information",
                ],
              },
              {
                title: "University Enrollment Support",
                desc: "Assistance with university enrollment and registration processes.",
                items: [
                  "Course registration guidance",
                  "Student ID card application",
                  "Campus facility introduction",
                  "Academic calendar overview",
                ],
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-3 text-gray-700">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-indigo-500 font-bold mr-2">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Post-Departure Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Post-Departure Services
            </h2>
            <div className="mx-auto w-24 h-1 bg-gradient-to-r from-[#E91E63] to-purple-500 rounded"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Once you arrive, we ensure a smooth transition and continuous support 
              for your settlement and academic success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                title: "Arrival Support",
                desc: "We ensure a smooth transition as you arrive at your destination.",
                items: [
                  "Airport reception coordination",
                  "Initial settlement assistance",
                  "Local SIM card and mobile setup",
                  "Transportation guidance",
                ],
              },
              {
                title: "Accommodation Settlement",
                desc: "Help finding and settling into your permanent accommodation.",
                items: [
                  "Permanent housing search support",
                  "Lease agreement assistance",
                  "Utility connection guidance",
                  "Neighborhood familiarization",
                ],
              },
              {
                title: "Administrative Setup",
                desc: "Assistance with essential administrative registrations and setup.",
                items: [
                  "Bank account opening support",
                  "Local registration with authorities",
                  "Health insurance activation",
                  "Tax identification number",
                ],
              },
              {
                title: "Ongoing Support",
                desc: "Continuous assistance throughout your stay for any concerns or questions.",
                items: [
                  "24/7 emergency helpline",
                  "Regular check-in sessions",
                  "Academic progress monitoring",
                  "Visa extension guidance",
                ],
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-3 text-gray-700">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-indigo-500 font-bold mr-2">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
