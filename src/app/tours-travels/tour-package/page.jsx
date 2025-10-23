// app/tour-packages/page.js
import Image from "next/image";

export default function TourPackagesPage() {
  const packages = [
    {
      name: "Economy Package",
      level: "Economy",
      description: "Essential travel experience with comfortable accommodations and basic amenities",
      duration: "5-7 Days",
      features: [
        "Return Economy Flight",
        "3 Star Hotel Accommodation", 
        "Daily Breakfast Included",
        "Basic Sightseeing Tour",
        "Group Transportation",
        "Visa Processing Assistance",
        "Travel Insurance",
        "24/7 Customer Support"
      ],
      bestFor: "Budget travelers, backpackers, students",
      color: "blue"
    },
    {
      name: "Standard Package", 
      level: "Standard",
      description: "Balanced comfort and value with enhanced services and better accommodations",
      duration: "6-8 Days",
      features: [
        "Return Economy Flight",
        "4 Star Hotel Accommodation",
        "Daily Breakfast & Lunch",
        "Comprehensive Sightseeing", 
        "Private Transportation",
        "Priority Visa Processing",
        "Travel Insurance",
        "English Speaking Guide",
        "Entrance Fees Included",
        "24/7 Dedicated Support"
      ],
      bestFor: "Families, couples, business travelers",
      popular: true,
      color: "green"
    },
    {
      name: "Deluxe Package",
      level: "Deluxe", 
      description: "Premium luxury experience with exclusive services and top-tier accommodations",
      duration: "7-10 Days",
      features: [
        "Return Business Class Flight",
        "5 Star Luxury Hotels & Resorts",
        "All Meals Included",
        "Premium Sightseeing & Activities",
        "Luxury Private Transportation", 
        "Express Visa Processing",
        "Comprehensive Travel Insurance",
        "Personal Tour Manager",
        "All Entrance Fees & Activities",
        "Special Experiences Included",
        "24/7 VIP Concierge Service"
      ],
      bestFor: "Honeymooners, luxury seekers, corporate groups",
      color: "purple"
    }
  ];

  const destinations = [
    "Singapore & Malaysia", "Thailand", "Dubai", "Maldives", "China", "Vietnam & Cambodia",
    "Indonesia", "Sri Lanka", "Nepal", "Bhutan", "Japan", "South Korea"
  ];

  const getColorClasses = (color, type) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-700',
        button: 'bg-blue-600 hover:bg-blue-700 text-white'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-700',
        button: 'bg-green-600 hover:bg-green-700 text-white'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-700',
        button: 'bg-purple-600 hover:bg-purple-700 text-white'
      }
    };
    return colors[color][type];
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Choose Your Travel Style
            </h1>
            <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
              Select from our three curated package levels - Economy, Standard, or Deluxe. 
              Each designed to match your travel preferences and budget.
            </h4>
          </div>
        </div>
      </section>

      {/* Available Destinations */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Available for Popular Destinations</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {destinations.map((destination, index) => (
              <span key={index} className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-gray-700 text-sm hover:border-gray-400 transition duration-300">
                {destination}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Our Package Levels</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            All packages are available for our Asian destinations. Contact us to get customized quotes for your preferred destination.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg, index) => (
              <div key={index} className={`flex flex-col h-full rounded-xl border-2 ${getColorClasses(pkg.color, 'border')} ${getColorClasses(pkg.color, 'bg')} overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px]`}>

                {/* Header Section - Fixed Height */}
                <div className="p-6 text-center border-b border-gray-200 flex-shrink-0">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center shadow-md">
                    <span className={`text-xl font-bold ${getColorClasses(pkg.color, 'text')}`}>
                      {pkg.level.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{pkg.description}</p>
                  <div className="inline-block bg-white px-3 py-1 rounded-full shadow-sm">
                    <span className="text-sm font-medium text-gray-700">{pkg.duration}</span>
                  </div>
                </div>

                {/* Features Section - Flexible but consistent */}
                <div className="p-6 flex-grow min-h-[280px]">
                  <h4 className={`text-lg mb-4 font-bold ${getColorClasses(pkg.color, 'text')}`}>Package Includes</h4>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <div className={`w-5 h-5 rounded-full ${getColorClasses(pkg.color, 'bg')} border ${getColorClasses(pkg.color, 'border')} flex items-center justify-center mr-3 mt-0.5 flex-shrink-0`}>
                          <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best For Section - Fixed Height */}
                <div className="px-6 pb-6 flex-shrink-0">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <p className="text-sm text-gray-600 text-center">
                      <span className="font-semibold text-gray-900">Ideal for: </span>
                      {pkg.bestFor}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-medium">1</div>
              <h3 className="font-medium text-gray-900 mb-2">Choose Package Level</h3>
              <p className="text-gray-600 text-sm">Select Economy, Standard, or Deluxe based on your preference</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-medium">2</div>
              <h3 className="font-medium text-gray-900 mb-2">Select Destination</h3>
              <p className="text-gray-600 text-sm">Tell us which Asian destination you want to visit</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-medium">3</div>
              <h3 className="font-medium text-gray-900 mb-2">Get Custom Quote</h3>
              <p className="text-gray-600 text-sm">We'll provide detailed pricing for your chosen package and destination</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-medium">4</div>
              <h3 className="font-medium text-gray-900 mb-2">Book & Travel</h3>
              <p className="text-gray-600 text-sm">Confirm your booking and get ready for an amazing journey</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}