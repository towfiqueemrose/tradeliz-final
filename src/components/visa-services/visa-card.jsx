import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function VisaCard() {
  return (
    <section className="py-8 px-4 max-w-7xl mx-auto">
      <div className="mb-16">
        {/* Header Section */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-700 leading-tight">
            Understanding Visa Types and Application <span className="">Process</span>
          </h1>
        </div>

        {/* Description */}
        <div className="lg:pt-4">
          <p className="text-gray-600 text-lg text-center leading-relaxed">
            Navigating the complexities of visa applications can be daunting. At Tradeliz Limited, we simplify the
            process, offering expert guidance and support for various visa types. Our goal is to ensure a smooth and
            stress-free experience, helping you achieve your travel aspirations with ease and confidence.
          </p>
        </div>
      </div>

      {/* Visa Types Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Tourist Visa */}
        <Card className="overflow-hidden border-0 shadow-lg h-[500px] flex flex-col">
          <div className="h-[220px] w-full overflow-hidden">
            <img
              src="/tourist-visa.webp"
              alt="Tourist visa consultation with world map and flags"
              className="w-full h-full object-cover"
            />
          </div>
          <CardContent className="p-4 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="text-xl font-bold text-gray-700   mb-2">Tourist Visa</h3>
              <p className="text-gray-600 leading-relaxed">
                Explore the world with our tourist visa services. We assist with applications for various destinations,
                ensuring you meet all requirements for a memorable travel experience. Let us handle the details, so you
                can focus on your adventure.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="mt-4 border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white transition-colors duration-200"
            >
              Learn More
            </Button>
          </CardContent>
        </Card>

        {/* Student Visa */}
        <Card className="overflow-hidden border-0 shadow-lg h-[500px] flex flex-col">
          <div className="h-[220px] w-full overflow-hidden">
            <img
              src="/student-visa.webp"
              alt="Student visa consultation session"
              className="w-full h-full object-cover"
            />
          </div>
          <CardContent className="p-4 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="text-xl font-bold text-gray-700   mb-2">Student Visa</h3>
              <p className="text-gray-600 leading-relaxed">
                Unlock your educational potential with our student visa assistance. We guide you through the application
                process, helping you secure your place at international institutions. Invest in your future with our
                expert support and personalized guidance.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="mt-4 border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white transition-colors duration-200"
            >
              Learn More
            </Button>
          </CardContent>
        </Card>

        {/* Business Visa */}
        <Card className="overflow-hidden border-0 shadow-lg h-[500px] flex flex-col">
          <div className="h-[220px] w-full overflow-hidden">
            <img
              src="/business-visa.webp"
              alt="Business visa consultation and partnership"
              className="w-full h-full object-cover"
            />
          </div>
          <CardContent className="p-4 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="text-xl font-bold text-gray-700   mb-2">Business Visa</h3>
              <p className="text-gray-600 leading-relaxed">
                Expand your business horizons with our business visa services. We facilitate your travel for meetings,
                conferences, and partnerships, ensuring compliance with all regulations. Let us help you build global
                connections and achieve your business goals.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="mt-4 border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white transition-colors duration-200"
            >
              Learn More
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
