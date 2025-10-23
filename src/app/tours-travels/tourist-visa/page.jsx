// app/visa/page.js
import Image from "next/image";

export default function VisaPage() {
  return (
    <div className="min-h-screen text-gray-700">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <Image
          src="/visa/hero.jpg"
          alt="Tourist Visa Assistance"
          fill
          className="object-cover opacity-60 -z-10"
        />
        <div className="relative flex flex-col items-center justify-center text-center px-6 py-12 md:py-24">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 drop-shadow-lg">
            Tourist Visa Assistance
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Hassle-free visa services for your dream destination. We guide you
            every step of the way to make your journey smooth and stress-free.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto text-justify px-6 py-16 max-w-6xl">
        <h2 className="text-3xl font-bold mb-6 text-center">
          About Tourist Visa
        </h2>
        <p className="text-lg leading-relaxed mb-6">
          A tourist visa is an official document that allows travelers to enter
          a foreign country for leisure, sightseeing, cultural exploration, or
          visiting family and friends. At Wanderlust Travels, we understand that
          applying for a visa can often be overwhelming. From gathering the
          right documents to understanding embassy guidelines, the process may
          seem complicated. That’s why our dedicated visa experts are here to
          simplify the journey for you.
        </p>
        <p className="text-lg leading-relaxed">
          Whether you are planning a short getaway or a long vacation, our team
          ensures that you receive the right guidance, accurate information, and
          complete assistance with your visa application. We work closely with
          embassies and consulates to provide up-to-date requirements and
          personalized solutions, giving you peace of mind while you prepare for
          your trip.
        </p>
      </section>

      {/* Requirements Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">
            General Visa Requirements
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Valid passport with at least 6 months of validity
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Recent passport-size photographs
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Completed visa application form
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Proof of financial stability (bank statements, salary slips)
                </span>
              </li>
            </ul>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Confirmed flight booking and travel itinerary
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Hotel reservation or accommodation details
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Travel insurance coverage (if required)
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-3 mt-1">•</span>
                <span className="text-lg leading-relaxed">
                  Invitation letter (if visiting friends or family)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services We Provide */}
      <section className="container mx-auto px-6 py-8 max-w-6xl">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Our Visa Services
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-4">
              1. Document Assistance
            </h3>
            <p className="text-lg leading-relaxed">
              One of the most common reasons for visa rejection is incomplete or
              incorrect documentation. Our experts carefully review your
              passport, application forms, photographs, financial documents, and
              travel itinerary to ensure everything is in order. We provide you
              with detailed checklists, templates, and guidance to avoid costly
              mistakes. With our support, you can feel confident that your
              paperwork will meet embassy standards.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-4">
              2. Application Submission
            </h3>
            <p className="text-lg leading-relaxed">
              Submitting a visa application can be time-consuming and confusing,
              especially when each country has its own process. We take care of
              filling out forms, scheduling appointments, and submitting
              applications directly to embassies or consulates. You will receive
              real-time updates about the status of your application, saving you
              both time and stress.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-4">
              3. Interview Guidance
            </h3>
            <p className="text-lg leading-relaxed">
              Many countries require applicants to attend a visa interview. This
              can be intimidating, but our team prepares you with mock interview
              sessions, sample questions, and professional coaching. We train
              you on how to answer confidently, what documents to carry, and how
              to present yourself. With our guidance, you can attend your
              interview fully prepared and stress-free.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-4">
              4. Travel Insurance & Add-ons
            </h3>
            <p className="text-lg leading-relaxed">
              Some destinations require mandatory travel insurance for visa
              approval. We provide reliable insurance plans that cover medical
              emergencies, trip cancellations, and lost baggage. Additionally,
              we help you with extra services like flight bookings, hotel
              reservations, and itinerary planning, ensuring your entire journey
              is seamless from start to finish.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
