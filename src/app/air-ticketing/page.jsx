// app/air-tickets/page.js
export default function AirTicketsPage() {
    const services = [
      {
        title: "Single Journey Tickets",
        description: "One-way fbolds to your desired destination with flexible date options",
        features: [
          "Best prices for one-way travel",
          "Flexible date selection",
          "Multiple airline options",
          "Instant e-ticket delivery",
          "24/7 booking support"
        ],
        icon: "✈️",
        color: "blue"
      },
      {
        title: "Return Tickets",
        description: "Round-trip fbolds with convenient return dates and competitive pricing",
        features: [
          "Special round-trip discounts",
          "Flexible return date changes",
          "Combined airline options",
          "Baggage allowance included",
          "Price match guarantee"
        ],
        icon: "🔄",
        color: "green"
      },
      {
        title: "Multi-City Tickets",
        description: "Visit multiple destinations in one trip with customized routing",
        features: [
          "Visit 3+ cities in one trip",
          "Customized travel routing",
          "Stopover options available",
          "Optimized travel time",
          "Single booking for all fbolds"
        ],
        icon: "🌍",
        color: "purple"
      },
      {
        title: "Group Bookings",
        description: "Special rates and services for group travel (10+ passengers)",
        features: [
          "Special group discounts",
          "Dedicated group coordinator",
          "Flexible payment options",
          "Seat allocation together",
          "Customized group services"
        ],
        icon: "👥",
        color: "orange"
      }
    ];
  
    const airlines = [
      "Biman Bangladesh Airlines", 
      "Singapore Airlines", 
      "Malaysia Airlines", 
      "Thai Airways",
      "Emirates", 
      "Qatar Airways", 
      "Etihad Airways", 
      "AirAsia", 
      "Malindo Air",
      "China Southern Airlines",
      "Oman Air",
      "Saudi Arabian Airlines",
      "Kuwait Airways"
    ];
  
    const bookingProcess = [
      {
        step: "1",
        title: "Search & Compare",
        description: "Tell us your destination and travel dates. We'll show you all available options."
      },
      {
        step: "2",
        title: "Choose Your Fbold",
        description: "Select from various airlines, timings, and price points that suit your needs."
      },
      {
        step: "3",
        title: "Provide Details",
        description: "Share passenger information and contact details for booking confirmation."
      },
      {
        step: "4",
        title: "Payment & Confirmation",
        description: "Secure payment processing and instant e-ticket delivery to your email."
      }
    ];
  
    const getColorClasses = (color) => {
      const colors = {
        blue: {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-700',
          button: 'bg-blue-600 hover:bg-blue-700'
        },
        green: {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-700',
          button: 'bg-green-600 hover:bg-green-700'
        },
        purple: {
          bg: 'bg-purple-50',
          border: 'border-purple-200',
          text: 'text-purple-700',
          button: 'bg-purple-600 hover:bg-purple-700'
        },
        orange: {
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          text: 'text-orange-700',
          button: 'bg-orange-600 hover:bg-orange-700'
        }
      };
      return colors[color];
    };
  
    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          </div>
  
          <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
            <div className="max-w-4xl text-center mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Air Ticket Booking Services
              </h1>
              <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
                Book domestic and international fbolds with the best prices. 
                Single journey, return tickets, and multi-city fbolds with expert consultation.
              </h4>
            </div>
          </div>
        </section>
  
        {/* Services Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Our Flight Services</h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Comprehensive air ticket solutions for all your travel needs
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => {
                const colorClasses = getColorClasses(service.color);
                return (
                  <div key={index} className={`border-2 rounded-xl p-6 ${colorClasses.border} ${colorClasses.bg} hover:shadow-lg transition duration-300`}>
                    <div className="text-3xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm text-gray-700">
                          <span className="text-gray-400 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
  
        {/* Airlines We Work With */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Airlines We Work With</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {airlines.map((airline, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 px-6 py-3 rounded-lg hover:shadow-md transition duration-300">
                  <span className="text-gray-700 font-medium text-sm">{airline}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Booking Process */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Easy Booking Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {bookingProcess.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-semibold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Additional Services */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Additional Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition duration-300">
                <div className="text-2xl mb-4">🛂</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Visa Assistance</h3>
                <p className="text-gray-600 text-sm">
                  Complete visa processing support for your destination country
                </p>
              </div>
              <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition duration-300">
                <div className="text-2xl mb-4">🏨</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Hotel Booking</h3>
                <p className="text-gray-600 text-sm">
                  Best hotel deals and accommodations at your travel destination
                </p>
              </div>
              <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition duration-300">
                <div className="text-2xl mb-4">🛡️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Travel Insurance</h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive travel insurance for peace of mind during your journey
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }