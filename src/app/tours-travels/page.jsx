// app/tours/page.js
import Image from "next/image";

export default function ToursPage() {
  return (
    <div className="min-h-screen text-gray-700">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <div className="relative flex flex-col items-center justify-center text-center px-6 py-8 md:py-20">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 drop-shadow-lg">
            Explore the World with Us
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Discover breathtaking destinations, unforgettable adventures, and
            world-class travel services tailored for you.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto text-justify px-6 py-12 max-w-6xl">
        <h2 className="text-3xl font-bold mb-6 text-center">About Our Tours</h2>
        <p className="text-lg leading-relaxed mb-6 ">
          At Wanderlust Travels, we believe that every journey is a story waiting
          to be told. Our company has been dedicated to crafting unique travel
          experiences for over a decade, combining luxury, adventure, and
          cultural immersion into every package. Whether you dream of exploring
          the bustling streets of Tokyo, relaxing on the pristine beaches of
          Bali, or embarking on a safari in Africa, we are here to make your
          dream a reality.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          We understand that travel is not just about the destination, but also
          about the journey. That’s why we provide end-to-end services that
          include flight booking, visa assistance, hotel reservations,
          transportation, guided tours, and 24/7 customer support. With our
          dedicated team of travel experts, you can sit back, relax, and focus
          on creating memories while we take care of the rest.
        </p>
        <p className="text-lg leading-relaxed">
          From solo travelers to families, honeymooners to corporate groups, we
          customize each travel plan to suit your budget, interests, and travel
          style. Our mission is to inspire you to explore, connect, and
          experience the world like never before.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="border max-w-6xl bg-white mx-auto rounded-md border-[#E91E63] py-8">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-md shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Expert Guidance</h3>
              <p>
                Our experienced travel advisors provide personalized
                recommendations and insider tips, ensuring every detail of your
                trip is perfectly planned.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Tailored Packages</h3>
              <p>
                From budget-friendly trips to luxury getaways, we design custom
                packages that fit your needs, preferences, and style of travel.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">24/7 Support</h3>
              <p>
                We provide round-the-clock assistance, so you can travel with
                peace of mind knowing that help is just a phone call away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-6 py-12 max-w-6xl">
        <h2 className="text-3xl font-bold mb-6 text-center">Our Services</h2>
        <p className="text-lg leading-relaxed mb-6 text-center">
          We offer a wide range of travel-related services to make your journey
          smooth and hassle-free:
        </p>
        <ul className="grid md:grid-cols-2 gap-6 text-lg list-disc pl-6">
          <li>International and Domestic Flight Booking</li>
          <li>Visa and Travel Insurance Assistance</li>
          <li>Hotel and Resort Reservations</li>
          <li>Group Tours and Private Travel Packages</li>
          <li>Adventure Activities and Excursions</li>
          <li>Corporate Travel Management</li>
        </ul>
      </section>


    </div>
  );
}
