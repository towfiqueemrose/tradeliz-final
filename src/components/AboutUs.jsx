import Image from "next/image";

const Statistic = ({ number, label }) => (
  <div className="space-y-1">
    <div className="text-2xl md:text-3xl font-bold text-gray-700">{number}</div>
    <div className="text-sm text-gray-600 font-medium">{label}</div>
  </div>
);

export default function AboutUs({ data }) {
  const company = data;

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-6">
                About Us
              </h2>
              <p className="text-lg text-gray-600 text-justify leading-relaxed mb-6">
                Tradeliz Limited stands as a pioneering force in Bangladesh's
                global connectivity landscape, with a distinguished legacy
                spanning over a decade in facilitating comprehensive
                international mobility solutions. Established with a visionary
                outlook, our organization has meticulously built its reputation
                as the premier gateway connecting Bangladeshi talent and
                ambitions to opportunities across the globe. Our extensive
                portfolio encompasses sophisticated visa processing services,
                streamlined international travel arrangements, and strategic
                manpower recruitment and deployment, creating a holistic
                ecosystem that supports both individual aspirations and national
                economic growth.
              </p>
            </div>

            {/* Show Employees only if it exists */}
            {company?.total_employees && (
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h1 className="font-bold text-2xl text-gray-700">
                    Our Employees: {company.total_employees}
                  </h1>
                </div>
              </div>
            )}
          </div>

          {/* Image Section */}
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/about.webp"
                alt="Team collaboration - diverse group of professionals working together"
                fill
                className="object-cover w-[768px] h-[450px]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
