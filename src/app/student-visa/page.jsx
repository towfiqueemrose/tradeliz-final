import React from 'react';
import { AcademicCapIcon, DocumentTextIcon, GlobeAltIcon, PaperAirplaneIcon, HomeModernIcon, CheckCircleIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const StudentVisaOverview = () => {
  const services = [
    {
      id: 1,
      title: 'Visa Consultation & Strategy',
      description: 'Comprehensive visa assessment and personalized application strategy. Our experts analyze your profile to maximize approval chances and provide detailed document preparation guidance.',
      icon: DocumentTextIcon
    },
    {
      id: 2,
      title: 'University Admissions',
      description: 'Strategic university selection and application management. We assist with program research, application preparation, and communication with institutions to secure your placement.',
      icon: AcademicCapIcon
    },
    {
      id: 3,
      title: 'Embassy Coordination',
      description: 'Professional liaison with diplomatic missions. We manage appointment scheduling, document submission, and follow-up procedures while keeping you informed at every stage.',
      icon: GlobeAltIcon
    },
    {
      id: 4,
      title: 'Travel Logistics',
      description: 'Seamless travel arrangement and transition planning. Our team coordinates flight bookings, airport transfers, and initial accommodation to ensure a smooth arrival.',
      icon: PaperAirplaneIcon
    },
    {
      id: 5,
      title: 'Settlement Support',
      description: 'Comprehensive post-arrival assistance. We facilitate accommodation finalization, bank account setup, local registration, and cultural orientation services.',
      icon: HomeModernIcon
    }
  ];

  const stats = [
    { number: '98%', label: 'Visa Success Rate' },
    { number: '500+', label: 'Universities Partnered' },
    { number: '15+', label: 'Countries Covered' },
    { number: '10K+', label: 'Students Assisted' }
  ];

  return (
    <>

      <div className="min-h-screen font-sans antialiased text-gray-900">
        
        {/* Hero Section */}
        <section className="relative bg-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          </div>

          <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
            <div className="max-w-4xl text-center mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Professional Visa Counselling
              </h1>
              <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
                Get expert guidance and step-by-step support for your visa application. From student to work and travel visas, we're here to simplify your journey.
              </h4>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive Student Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                End-to-end professional support for your international education journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div 
                  key={service.id}
                  className="bg-gray-50 rounded-lg border border-gray-200 hover:border-[#E91E63] transition-all duration-300 p-8 group"
                >
                  <div className="text-gray-700 mb-5">
                    <service.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-[#E91E63] transition-colors">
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
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Professional Process
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-semibold">1</div>
                <h3 className="font-semibold text-gray-900 mb-2">Initial Assessment</h3>
                <p className="text-gray-600 text-sm">Comprehensive profile evaluation and goal alignment</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-semibold">2</div>
                <h3 className="font-semibold text-gray-900 mb-2">Strategy Development</h3>
                <p className="text-gray-600 text-sm">Customized plan for university and visa applications</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-semibold">3</div>
                <h3 className="font-semibold text-gray-900 mb-2">Application Management</h3>
                <p className="text-gray-600 text-sm">Professional handling of all documentation and submissions</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#E91E63] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-semibold">4</div>
                <h3 className="font-semibold text-gray-900 mb-2">Post-Approval Support</h3>
                <p className="text-gray-600 text-sm">Comprehensive pre-departure and settlement assistance</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default StudentVisaOverview;