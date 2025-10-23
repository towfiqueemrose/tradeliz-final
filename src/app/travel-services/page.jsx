import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TravelBookingPage() {
  return (
    <div className="max-w-7xl mx-auto mb-10">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-700 leading-tight">
              Your Gateway to{" "}
              <span className="text-[#E91E63] relative">Seamless</span>
            </h1>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-700 leading-tight">
              Travel Planning and Booking
            </h2>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              At Tradeliz Limited, we understand that travel planning can be
              overwhelming. That's why we offer comprehensive air ticketing and
              hotel booking services to simplify your journey. Whether you're
              planning a business trip or a leisurely vacation, we're here to
              assist you every step of the way, ensuring a hassle-free
              experience.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Effortless Air Ticketing */}
          <Card className="border-0 shadow-none">
            <CardContent className="p-0 space-y-6">
              <div className="aspect-[16/9] rounded-t-lg overflow-hidden">
                <img
                  src="/plane.webp"
                  alt="Airport terminal with travelers"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4 px-5">
                <h3 className="text-2xl font-bold text-gray-700">
                  Effortless Air Ticketing
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We provide access to a wide range of airlines and flight
                  options, ensuring you find the best deals and convenient
                  schedules. Our team is dedicated to making your air travel
                  arrangements seamless and stress-free.
                </p>
                <Button
                  variant="outline"
                  className="border-[#E91E63] mb-5 text-[#E91E63] hover:bg-[#E91E63] hover:text-white bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Luxury Hotel Stays */}
          <Card className="border-0 shadow-none">
            <CardContent className="p-0 space-y-6">
              <div className="aspect-[16/9] rounded-t-lg overflow-hidden">
                <img
                  src="/luxury-hotel.webp"
                  alt="Luxury hotel lobby"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4 px-5">
                <h3 className="text-2xl font-bold text-gray-700">
                  Luxury Hotel Stays
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Choose from a vast selection of hotels worldwide, from
                  budget-friendly accommodations to luxurious resorts. We
                  partner with top hotel chains to offer you the best rates and
                  exclusive deals for your stay.
                </p>
                <Button
                  variant="outline"
                  className="border-[#E91E63]  mb-5 text-[#E91E63] hover:bg-[#E91E63] hover:text-white bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Explore the World */}
          <Card className="border-0 shadow-none">
            <CardContent className="p-0 space-y-6">
              <div className="aspect-[16/9] rounded-t-lg overflow-hidden">
                <img
                  src="/world-map.webp"
                  alt="World map with travel destinations"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4 px-5">
                <h3 className="text-2xl font-bold text-gray-700">
                  Explore the World
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Discover exciting destinations and plan your dream vacation
                  with Tradeliz Limited. Our travel experts can provide
                  personalized recommendations and assist you in creating
                  unforgettable travel experiences.
                </p>
                <Button
                  variant="outline"
                  className="border-[#E91E63] mb-5 text-[#E91E63] hover:bg-[#E91E63] hover:text-white bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="relative flex items-center mt-10 justify-center">
        {/* Content */}
        <div className="relative w-full max-w-6xl mx-auto px-6 text-center">
          {/* Brand Header */}
          <div className="inline-flex items-center px-6 py-3 rounded-full uppercase mb-10 shadow-md bg-gray-100 border border-gray-200">
            <div className="w-2 h-2 bg-[#E91E63] rounded-full mr-3 animate-pulse"></div>
            SEAMLESS TRAVEL
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl -my-10 font-extrabold text-gray-900 tracking-tight mb-8 leading-tight max-w-6xl mx-auto">
            Effortless Booking{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E91E63] to-pink-500">
              Experience
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12 max-w-6xl mx-auto p-6 md:p-8 rounded-2xl bg-gray-50 border border-gray-200 shadow-sm">
            At Tradeliz Limited, we understand the importance of a hassle-free
            booking process. Our partnerships with leading airlines and hotels
            worldwide enable us to offer you the best deals and a wide range of
            options. Book your flights and accommodations with ease and
            confidence, knowing you're getting the best value. We are committed
            to making your travel arrangements as smooth as possible.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <Button
              size="lg"
              className="px-6 py-4 text-xl font-bold rounded-full shadow-xl bg-gradient-to-r from-[#E91E63] to-pink-500 hover:scale-105 transition-transform duration-300 text-white"
            >
              Book Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
