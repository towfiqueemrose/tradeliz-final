import Image from "next/image";

export default function HajjServices() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto text-center px-6 py-8 md:py-20 relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
            Hajj Services
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light max-7-2xl opacity-90">
            Your Spiritual Journey to the Holy Land
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Paragraphs */}
          <div className="max-w-5xl mx-auto mb-16 md:mb-20">
            <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8 text-justify">
              Embark on the spiritual journey of a lifetime with our
              comprehensive Hajj services. Hajj is one of the five pillars of
              Islam and represents the ultimate act of worship for Muslims
              worldwide. Our carefully designed Hajj packages ensure that your
              spiritual journey is seamless, comfortable, and deeply meaningful.
              We understand the significance of this sacred pilgrimage and are
              committed to providing services that allow you to focus entirely
              on your worship and spiritual growth.
            </p>

            <p className="text-lg md:text-xl leading-relaxed text-gray-700 text-justify">
              With years of experience in facilitating pilgrimages, we offer
              end-to-end solutions that cover every aspect of your Hajj journey.
              From visa processing and accommodation arrangements to
              transportation and spiritual guidance, our team of dedicated
              professionals handles all the logistical details. We work with
              trusted partners in Saudi Arabia to ensure that your stay in
              Makkah and Madinah is comfortable and conducive to worship, with
              accommodations located in close proximity to the Holy Mosques.
            </p>
          </div>

          {/* Benefits Section */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-2xl lg:text-3xl font-bold text-center text-green-700 mb-12 md:mb-16">
              Our Hajj Service Benefits
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4">
              {/* Benefit Card 1 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🕌</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Premium Accommodation
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Hotels within walking distance of the Holy Mosques in Makkah
                  and Madinah with premium amenities
                </p>
              </div>

              {/* Benefit Card 2 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Complete Visa Processing
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  End-to-end visa assistance with dedicated documentation
                  support and expert guidance
                </p>
              </div>

              {/* Benefit Card 3 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🚌</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Comfortable Transportation
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Air-conditioned buses and dedicated transport between holy
                  sites with experienced drivers
                </p>
              </div>

              {/* Benefit Card 4 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">👨‍🏫</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Expert Guidance
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Knowledgeable scholars and guides to assist with religious
                  rituals and spiritual practices
                </p>
              </div>

              {/* Benefit Card 5 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🍽️</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Quality Catering
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Nutritious halal meals throughout your pilgrimage journey with
                  diverse menu options
                </p>
              </div>

              {/* Benefit Card 6 */}
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:-translate-y-2">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-3">
                  Medical Support
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  24/7 medical assistance and emergency support services with
                  qualified healthcare professionals
                </p>
              </div>
            </div>
          </div>

          {/* Madinah Image Section */}
          <div className="mb-20">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src="/new-version/madina.jpg" // Replace with your actual image path
                    alt="Al-Masjid an-Nabawi in Madinah"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-green-700 mb-4">
                    Visit the Prophet's Mosque in Madinah
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Experience the peace and serenity of Al-Masjid an-Nabawi,
                    the final resting place of Prophet Muhammad (PBUH). Our
                    packages include comfortable accommodation near the mosque
                    and guided visits to historical Islamic sites.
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
              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Hajj educational workshops and orientation sessions
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Group coordination and management
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Mobile SIM cards with local data packages
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Luggage handling and storage services
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Multilingual support staff
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">
                  Emergency contact and assistance 24/7
                </span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Zamzam water distribution</span>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Ihram and pilgrimage kit</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
