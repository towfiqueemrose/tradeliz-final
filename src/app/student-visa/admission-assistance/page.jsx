import { GraduationCap, BookOpen, FileText, Globe, ArrowRight, Star } from "lucide-react";

const steps = [
  {
    icon: GraduationCap,
    title: "University Selection",
    desc: "We guide you to choose the right university based on your academic profile and career goals.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: BookOpen,
    title: "Course Guidance",
    desc: "Get expert advice to select courses that align with your future career path.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: FileText,
    title: "Application Assistance",
    desc: "We assist in preparing, reviewing, and submitting strong applications.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Globe,
    title: "Visa Support",
    desc: "Complete support with documentation, SOPs, and interview preparation for your visa.",
    gradient: "from-green-500 to-teal-500",
  },
];

export default function AdmissionAssistancePage() {
  return (
    <section className="min-h-screen py-16 px-6 md:px-20">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 mb-6">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-gray-700">Trusted by 10,000+ Students</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
          Admission Assistance
        </h1>
        
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          From choosing the right university to visa preparation — we provide end-to-end guidance 
          to help you achieve your <span className="font-semibold text-gray-800">study abroad dream</span>.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
        {steps.map((step, i) => (
          <div
            key={i}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white hover:border-gray-100 hover:-translate-y-2"
          >
            {/* Gradient Border Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r ${step.gradient} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            
            {/* Number Badge */}
            <div className="absolute -top-3 -left-3 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
              {i + 1}
            </div>
            
            <div className="flex flex-col items-center text-center">
              {/* Icon with Gradient Background */}
              <div className={`p-4 rounded-2xl bg-gradient-to-r ${step.gradient} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              
              {/* Hover Arrow */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "98%", label: "Success Rate" },
            { number: "500+", label: "Universities" },
            { number: "50+", label: "Countries" },
            { number: "24/7", label: "Support" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <div className="max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-600">Get personalized guidance from our expert counselors</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/contact"
            className="px-8 py-4 bg-gradient-to-r from-gray-800 to-gray-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Get Free Consultation
            <ArrowRight className="w-5 h-5" />
          </a>
          
          <a
            href="/services"
            className="px-8 py-4 bg-white text-gray-800 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-gray-300"
          >
            View All Services
          </a>
        </div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 animate-float animation-delay-2000"></div>
    </section>
  );
}