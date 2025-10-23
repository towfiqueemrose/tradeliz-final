import Image from "next/image";

export default function UmrahServices() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto text-center px-6 py-8 md:py-20 relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
            Umrah Services
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light max-7-2xl opacity-90">
            Your Gateway to a Blessed Journey
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Paragraphs */}
          <div className="max-w-5xl mx-auto mb-16 md:mb-20">
            <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8 text-justify">
              Perform the sacred pilgrimage of Umrah with complete peace of
              mind. Umrah is a Sunnah of our beloved Prophet Muhammad (PBUH),
              offering Muslims the opportunity to purify their souls and renew
              their faith. Our Umrah packages are carefully designed to make
              your journey smooth, comfortable, and spiritually uplifting.
            </p>

            <p className="text-lg md:text-xl leading-relaxed text-gray-700 text-justify">
              From visa arrangements to accommodation near the Holy Mosques in
              Makkah and Madinah, we provide end-to-end support for your Umrah
              journey. Whether you are traveling individually, with family, or
              in a group, our experienced team ensures a hassle-free experience,
              allowing you to focus fully on your ibadah.
            </p>
          </div>

          {/* Benefits Section */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-2xl lg:text-3xl font-bold text-center text-green-700 mb-12 md:mb-16">
              Our Umrah Service Benefits
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🏨</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Convenient Accommodation
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Stay close to the Holy Kaaba in Makkah and the Prophet’s
                  Mosque in Madinah with modern amenities.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🛂</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Visa Assistance
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Complete support for Umrah visa processing with guidance at
                  every step.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🚐</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Comfortable Transport
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Private air-conditioned transport for airport transfers and
                  Ziyarat tours.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">📖</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Religious Guidance
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Scholars and guides available to help you perform Umrah
                  rituals properly.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🍱</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Nutritious Meals
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Quality halal meals with a variety of menu options for your
                  comfort.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">⚕️</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Medical Assistance
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Access to 24/7 medical support and emergency care throughout
                  your stay.
                </p>
              </div>
            </div>
          </div>

          {/* Madinah Section */}
          <div className="mb-20">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src="/new-version/madina.jpg" 
                    alt="Al-Masjid an-Nabawi during Umrah"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-green-700 mb-4">
                    Ziyarat in Madinah
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Visit Al-Masjid an-Nabawi and explore important historical
                    Islamic sites with guided tours, enriching your Umrah
                    experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-12">
              Additional Services Included
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {[
                "Umrah orientation sessions",
                "Dedicated group management",
                "Mobile SIM cards with data",
                "Luggage handling services",
                "Multilingual support staff",
                "24/7 emergency contact",
                "Zamzam water supply",
                "Ihram kit & prayer essentials",
              ].map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
