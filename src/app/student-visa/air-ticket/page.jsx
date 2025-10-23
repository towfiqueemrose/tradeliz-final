// app/student-air-tickets/page.js
export default function StudentAirTicketsPage() {
  const flightCategories = [
    {
      type: "Semester Start Flights",
      description: "Book early for major intake seasons with guaranteed seats",
      deadline: "Book 3 months in advance",
      discount: "Up to 25% OFF",
      destinations: ["USA - August", "UK - September", "Canada - January", "Australia - February"]
    },
    {
      type: "Last Minute Student Deals",
      description: "Urgent flights for late admissions with quick processing",
      deadline: "Departure within 2-4 weeks",
      discount: "15-20% OFF",
      destinations: ["All Major Destinations", "Priority Processing", "Express Visa Support"]
    },
    {
      type: "Group Student Flights",
      description: "Travel with classmates from same university or city",
      deadline: "Minimum 5 students",
      discount: "Extra 10% OFF",
      destinations: ["Same University", "Same City", "Coordinated Arrival", "Group Discounts"]
    }
  ];

  const baggageInfo = [
    {
      airline: "Emirates",
      economy: "30kg + 7kg cabin",
      student: "40kg + 7kg cabin",
      extra: "10kg additional"
    },
    {
      airline: "Qatar Airways",
      economy: "25kg + 7kg cabin",
      student: "35kg + 7kg cabin",
      extra: "10kg additional"
    },
    {
      airline: "Turkish Airlines",
      economy: "23kg + 8kg cabin",
      student: "33kg + 8kg cabin",
      extra: "10kg additional"
    },
    {
      airline: "Singapore Airlines",
      economy: "25kg + 7kg cabin",
      student: "35kg + 7kg cabin",
      extra: "10kg additional"
    }
  ];

  const essentialServices = [
    {
      title: "Flight + Visa Package",
      description: "Combine your flight booking with visa processing for complete convenience",
      features: ["Synchronized dates", "Document coordination", "Single point contact"],
      price: "Package Discount Available"
    },
    {
      title: "Airport Meet & Greet",
      description: "Get assistance upon arrival at your destination airport",
      features: ["Airport pickup", "Local SIM card", "Initial accommodation transfer"],
      price: "From ৳ 5,000"
    },
    {
      title: "Excess Baggage Solutions",
      description: "Special rates for additional baggage beyond student allowance",
      features: ["Pre-booked excess baggage", "Special student rates", "Door-to-door shipping"],
      price: "From ৳ 2,500/kg"
    }
  ];

  const studentChecklist = [
    "Valid student visa/passport",
    "University admission letter",
    "Student ID card/verification",
    "Financial proof documents",
    "Health insurance details",
    "Accommodation confirmation"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Student Air Ticket Services
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Exclusive discounted fares with extra baggage allowance for students traveling abroad for education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300">
              Check Student Fare
            </button>
            <button className="border border-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
              Quick Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Flight Categories */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Flight Options</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {flightCategories.map((category, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-300">
                <h3 className="text-lg font-medium text-gray-900 mb-3">{category.type}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Best for:</span>
                    <span className="text-gray-900">{category.deadline}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Discount:</span>
                    <span className="text-green-600">{category.discount}</span>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Available For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.destinations.map((dest, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {dest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Baggage Comparison */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Baggage Allowance</h2>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="grid grid-cols-4 gap-4 text-sm font-medium text-gray-900 mb-4">
              <div>Airline</div>
              <div>Standard</div>
              <div>Student</div>
              <div>Extra</div>
            </div>
            
            <div className="space-y-4">
              {baggageInfo.map((airline, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm border-b border-gray-100 pb-4 last:border-0">
                  <div className="font-medium text-gray-900">{airline.airline}</div>
                  <div className="text-gray-600">{airline.economy}</div>
                  <div className="text-green-600 font-medium">{airline.student}</div>
                  <div className="text-blue-600">{airline.extra}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">
              * Additional baggage requires student verification
            </p>
          </div>
        </div>
      </section>

      {/* Essential Services */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Additional Services</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {essentialServices.map((service, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                
                <div className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="text-gray-400 mr-2">•</span>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="text-sm font-medium text-gray-900">
                  {service.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Checklist */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Required Documents</h2>
          
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="grid md:grid-cols-2 gap-4">
              {studentChecklist.map((item, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <span className="w-5 h-5 bg-gray-100 border border-gray-300 rounded mr-3 flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}