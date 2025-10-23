// components/ServicesOverview.js
export default function ServicesOverview() {
    const services = [
      {
        title: "Travel Booking",
        description: "Complete travel solutions including flights, hotels, and customized tour packages with exclusive deals and seamless arrangements.",
        features: [
          "Flight & Hotel Booking",
          "Tour Packages",
          "Group & Corporate Travel",
          "Travel Insurance"
        ]
      },
      {
        title: "Student Visa",
        description: "End-to-end student visa assistance for international education with expert guidance on documentation and interview preparation.",
        features: [
          "Visa Consultation",
          "Document Preparation",
          "Interview Coaching",
          "Application Tracking"
        ]
      },
      {
        title: "Hajj & Umrah",
        description: "Comprehensive pilgrimage services with complete logistical support and spiritual guidance for a meaningful journey.",
        features: [
          "Complete Packages",
          "Visa Processing",
          "Accommodation & Transport",
          "Spiritual Guidance"
        ]
      }
    ];
  
    return (
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional travel solutions tailored to your needs with years of industry expertise
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-gray-50 rounded-xl p-8 transition-all duration-300 border border-gray-200 hover:border-[#E91E63]/40">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[#E91E63] rounded-lg flex items-center justify-center  transition-colors duration-300">
                    <span className="text-white font-semibold text-lg">
                      {service.title.split(' ').map(word => word[0]).join('')}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors duration-200">
                    Learn more →
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600">
              Need a custom solution?{" "}
              <a href="/contact" className="text-blue-600 font-medium hover:text-blue-700 underline">
                Contact us for personalized service
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }