// app/schengen/page.js
import Image from "next/image";
import Link from "next/link";

export default function SchengenVisaPage() {
  const stats = [
    { number: "26", label: "Schengen Countries" },
    { number: "90", label: "Days Maximum Stay" },
    { number: "15", label: "Days Processing Time" },
    { number: "€90", label: "Visa Fee" }
  ];

  const schengenCountries = [
    "Austria", "Belgium", "Czech Republic", "Denmark", "Estonia", 
    "Finland", "France", "Germany", "Greece", "Hungary", 
    "Iceland", "Italy", "Latvia", "Liechtenstein", "Lithuania", 
    "Luxembourg", "Malta", "Netherlands", "Norway", "Poland", 
    "Portugal", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland"
  ];

  const requirements = [
    {
      title: "Valid Passport",
      description: "Original passport with at least two blank pages, valid for three months beyond your intended stay"
    },
    {
      title: "Visa Application Form",
      description: "Completed and signed Schengen visa application form"
    },
    {
      title: "Recent Photographs",
      description: "Two identical passport-sized color photographs with white background"
    },
    {
      title: "Travel Medical Insurance",
      description: "Minimum coverage of €30,000 for emergency medical treatment and repatriation"
    },
    {
      title: "Proof of Accommodation",
      description: "Hotel reservations or invitation letter from host in Schengen countries"
    },
    {
      title: "Flight Itinerary",
      description: "Round-trip flight reservation or confirmed booking"
    },
    {
      title: "Proof of Financial Means",
      description: "Bank statements for last three months showing sufficient funds"
    },
    {
      title: "Cover Letter",
      description: "Detailed purpose and itinerary of your visit"
    },
    {
      title: "Employment Status Proof",
      description: "Employment contract, leave permission, or business registration documents"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Determine Main Destination",
      description: "Identify the country where you will spend the longest period or your first point of entry"
    },
    {
      step: "02",
      title: "Document Preparation",
      description: "Collect and organize all required documents as per the checklist"
    },
    {
      step: "03",
      title: "Appointment Booking",
      description: "Schedule an appointment with the respective embassy or visa application center"
    },
    {
      step: "04",
      title: "Application Submission",
      description: "Submit your application and provide biometric data including fingerprints"
    },
    {
      step: "05",
      title: "Application Processing",
      description: "Wait for the embassy to process your application, typically 15 calendar days"
    },
    {
      step: "06",
      title: "Visa Collection",
      description: "Collect your passport with the visa stamp and verify all details"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-8 md:py-12">
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl  font-bold mb-6 tracking-tight">
            Schengen Visa
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-gray-200">
            Professional visa application services for seamless travel across 26 European countries
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium text-sm uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="py-12 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Schengen Member Countries</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The Schengen Area comprises 26 European countries that have abolished passport and other types of border control at their mutual borders
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {schengenCountries.map((country, index) => (
              <div 
                key={index}
                className="bg-white border-x-4 border-[#E91E63] hover:bg-[#E91E63]/10 rounded-lg p-4 hover:shadow-md transition-all duration-300 hover:border-[#E91E63]"
              >
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#E91E63] rounded-full mr-3"></div>
                  <span className="text-gray-800 font-medium">{country}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Required Documents</h2>
            <p className="text-gray-600">Complete checklist of documents needed for your Schengen visa application</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {requirements.map((item, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start mb-4">
                  <div className="w-8 h-8 bg-[#E91E63]/10 text-[#E91E63] rounded-lg flex items-center justify-center font-bold text-sm mr-4">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Application Process</h2>
            <p className="text-gray-600">Step-by-step guide to successfully obtain your Schengen visa</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {processSteps.map((item, index) => (
              <div 
                key={index}
                className="relative"
              >
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                  <div className="text-2xl font-bold text-[#E91E63] mb-3">{item.step}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Important Information</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-1">
                <h3 className="font-semibold text-gray-800 mb-1">Processing Time</h3>
                <p className="text-gray-600 text-sm">Standard processing time is 15 calendar days. During peak seasons, it may take up to 45 days.</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4 py-1">
                <h3 className="font-semibold text-gray-800 mb-1">Application Timing</h3>
                <p className="text-gray-600 text-sm">Apply at least 4-6 weeks before your intended travel date. Earliest application is 6 months before travel.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4 py-1">
                <h3 className="font-semibold text-gray-800 mb-1">Visa Validity</h3>
                <p className="text-gray-600 text-sm">Schengen visas are typically valid for 90 days within any 180-day period.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer Note */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            Disclaimer: This service provides guidance and assistance. Final visa approval rests with the respective embassy or consulate.
          </p>
        </div>
      </section>
    </div>
  );
}