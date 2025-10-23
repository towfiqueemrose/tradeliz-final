import { Check } from "lucide-react"
import Image from "next/image"

export default function VisaProcessingHero() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 order-1 lg:order-1">
          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-700 leading-tight">
              <span className="text-[#E91E63]">Seamless</span> Visa Processing for Your Global Aspirations
            </h1>
            <p className="text-lg text-gray-600   text-pretty leading-relaxed">
              Navigating the complexities of visa applications can be daunting. At Tradeliz Limited, we simplify the
              process, providing expert guidance and support to ensure your visa application is handled efficiently and
              effectively. Let us help you unlock your global opportunities.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-[#E91E63]/10 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-[#E91E63]" />
              </div>
              <span className="text-gray-600  font-medium">Expert guidance on visa requirements</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-[#E91E63]/10 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-[#E91E63]" />
              </div>
              <span className="text-gray-600  font-medium">Streamlined application process</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-[#E91E63]/10 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-[#E91E63]" />
              </div>
              <span className="text-gray-600  font-medium">Dedicated support throughout</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-[200px] sm:h-[250px] lg:h-[450px] order-0 lg:order-2">
          <Image
            src="/visahero.webp"
            alt="Professional woman holding passport and travel documents with world map background"
            fill
            className="object-cover rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </div>
  )
}
