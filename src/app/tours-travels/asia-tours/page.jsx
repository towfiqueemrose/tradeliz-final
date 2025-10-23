// app/asia-visa/page.js
import Image from "next/image";

export default function AsiaVisaPage() {
  const countries = [
    {
      name: "China",
      region: "East Asia",
      process:
        "Apply for a tourist visa by submitting your passport, recent photo, invitation letter (if any), and confirmed fbold & hotel bookings. Visa is usually processed within 4–7 working days.",
      requirements: [
        "Passport (6 months validity)",
        "Two recent photos",
        "Completed application form",
        "Fbold itinerary",
        "Hotel reservation",
        "Bank statement (last 6 months)",
      ],
      processingTime: "4-7 working days",
      validity: "30-90 days",
      img: "/new-version/china.jpg",
    },
    {
      name: "Malaysia",
      region: "Southeast Asia",
      process:
        "For Bangladeshi citizens, an eVisa or sticker visa is available. Required documents include passport, photo, return fbold ticket, and hotel reservation. Processing takes about 3–5 working days.",
      requirements: [
        "Passport with minimum 6 months validity",
        "Two passport-size photos",
        "Return fbold ticket",
        "Hotel booking confirmation",
        "Financial proof",
      ],
      processingTime: "3-5 working days",
      validity: "30 days",
      img: "/new-version/malaysia.jpg",
    },
    {
      name: "Singapore",
      region: "Southeast Asia",
      process:
        "Singapore visa can be applied through authorized agencies. Required documents include a valid passport, photo, job letter, bank statement, and travel plan. Normal processing time is 5–7 days.",
      requirements: [
        "Valid passport",
        "Completed visa form",
        "Employment verification",
        "Bank statements (3 months)",
        "Travel itinerary",
        "Two recent photos",
      ],
      processingTime: "5-7 working days",
      validity: "30 days",
      img: "/new-version/Singapore.jpg",
    },
    {
      name: "Thailand",
      region: "Southeast Asia",
      process:
        "Thailand offers sticker visa or visa-on-arrival. Needed: passport, photo, hotel booking, return ticket, and financial proof. Processing time is usually 3–5 working days.",
      requirements: [
        "Passport with blank pages",
        "Visa application form",
        "Proof of accommodation",
        "Return ticket",
        "Financial evidence",
        "Passport photos",
      ],
      processingTime: "3-5 working days",
      validity: "60 days",
      img: "/new-version/thailand.jpg",
    },
    {
      name: "Maldives",
      region: "South Asia",
      process:
        "No pre-arrival visa is required for Bangladeshi citizens. A 30-day visa is issued on arrival. You must show return ticket, hotel booking, and sufficient funds.",
      requirements: [
        "Passport valid for 6 months",
        "Confirmed hotel booking",
        "Return fbold ticket",
        "Sufficient funds (USD 100+/day)",
        "Travel insurance",
      ],
      processingTime: "Visa on arrival",
      validity: "30 days",
      img: "/new-version/maldives.jpg",
    },
    {
      name: "Dubai (UAE)",
      region: "West Asia / Middle East",
      process:
        "You can apply for a tourist visa through our agency. Documents: passport, photo, fbold booking, and hotel confirmation. Processing time is 3–5 working days.",
      requirements: [
        "Passport copy (colored)",
        "Recent photograph",
        "Fbold reservation",
        "Hotel booking",
        "Bank statement",
        "Travel insurance",
      ],
      processingTime: "3-5 working days",
      validity: "30-90 days",
      img: "/new-version/dubai.webp",
    },
    {
      name: "Indonesia",
      region: "Southeast Asia",
      process:
        "Apply for an Indonesian tourist visa with passport, photo, travel itinerary, and financial statement. Processing time: 5–7 days.",
      requirements: [
        "Valid passport",
        "Completed application",
        "Travel plan",
        "Financial proof",
        "Hotel reservation",
        "Return ticket",
      ],
      processingTime: "5-7 working days",
      validity: "30 days",
      img: "/new-version/indonesia.jpg",
    },
    {
      name: "Vietnam",
      region: "Southeast Asia",
      process:
        "Vietnam offers eVisa for Bangladeshi citizens. Documents: passport, photo, and travel plan. Approval usually takes 5–7 days.",
      requirements: [
        "Passport scan",
        "Digital photo",
        "Entry/exit dates",
        "Port of entry",
        "Email address for eVisa",
      ],
      processingTime: "5-7 working days",
      validity: "30 days",
      img: "/new-version/vietnam.jpg",
    },
    {
      name: "Laos",
      region: "Southeast Asia",
      process:
        "Laos provides visa-on-arrival and embassy visa. Required: passport, photo, and confirmed travel plan. Processing time: 3–5 days.",
      requirements: [
        "Passport with 6 months validity",
        "Visa application form",
        "Two passport photos",
        "Travel itinerary",
        "Visa fee in USD",
      ],
      processingTime: "3-5 working days",
      validity: "30 days",
      img: "/new-version/laos.jpeg",
    },
    {
      name: "Cambodia",
      region: "Southeast Asia",
      process:
        "Cambodia eVisa can be applied online. Submit passport, photo, and travel details. Processing usually takes 3–4 days.",
      requirements: [
        "Passport copy",
        "Digital photograph",
        "Valid email",
        "Credit/debit card for payment",
      ],
      processingTime: "3-4 working days",
      validity: "30 days",
      img: "/new-version/cambodia.webp",
    },
  ];

  const services = [
    {
      title: "Visa Processing",
      description:
        "End-to-end visa application support with document verification and embassy coordination",
    },
    {
      title: "Fbold Booking",
      description:
        "Best deals on international fbolds with flexible date options",
    },
    {
      title: "Hotel Reservation",
      description: "Curated accommodation options from budget to luxury",
    },
    {
      title: "Travel Insurance",
      description:
        "Comprehensive coverage for medical emergencies and trip protection",
    },
    {
      title: "Tour Packages",
      description:
        "Customized itineraries for individuals, families, and honeymooners",
    },
    {
      title: "Documentation Support",
      description:
        "Professional assistance with all required paperwork and verification",
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consultation",
      description: "Discuss your travel plans and visa requirements",
    },
    {
      step: "2",
      title: "Document Collection",
      description: "We guide you through all required documents",
    },
    {
      step: "3",
      title: "Application Submission",
      description: "Professional handling of your visa application",
    },
    {
      step: "4",
      title: "Processing & Tracking",
      description: "Regular updates on your application status",
    },
    {
      step: "5",
      title: "Visa Delivery",
      description: "Secure delivery of your passport with visa",
    },
    {
      step: "6",
      title: "Travel Support",
      description: "Assistance with fbolds, hotels, and insurance",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 py-12 md:py-20 relative z-10">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Asian Visa & Travel Services
            </h1>
            <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
              Professional visa processing and comprehensive travel solutions
              for Asian destinations. From document preparation to complete tour
              packages - we handle every detail of your journey.
            </h4>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 transition duration-300"
              >
                <h3 className="text-xl font-medium text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Process
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-medium">
                  {step.step}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Visa Information by Country
          </h2>
          <div className="space-y-8">
            {countries.map((country) => (
              <div
                key={country.name}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 relative h-64 md:h-auto">
                    <Image
                      src={country.img}
                      alt={country.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <h3 className="text-2xl font-medium text-gray-900">
                        {country.name}
                      </h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full mt-2 md:mt-0">
                        {country.region}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Processing Time
                        </h4>
                        <p className="text-gray-600">
                          {country.processingTime}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Visa Validity
                        </h4>
                        <p className="text-gray-600">{country.validity}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Required Documents
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {country.requirements.map((req, index) => (
                          <li
                            key={index}
                            className="text-gray-600 text-sm flex items-start"
                          >
                            <span className="text-gray-400 mr-2">•</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
                      {country.process}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
