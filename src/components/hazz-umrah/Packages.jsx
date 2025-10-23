import { Button } from "@/components/ui/button";
import { packages } from "@/Data/data";
import Image from "next/image";

export default function HajjUmrahPackages() {
  

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-700 mb-6">
          Explore Our Exclusive{" "}
          <span className="text-[#E91E63]">Hajj & Umrah Packages</span>
        </h2>
        <p className="text-gray-600 text-center text-lg max-w-4xl mx-auto">
          We at Tradeliz Limited understand the spiritual significance of Hajj
          and Umrah. Our meticulously crafted packages ensure a seamless and
          enriching pilgrimage experience. Choose from a variety of options
          tailored to your needs and budget, with expert guidance every step of
          the way. Let us help you fulfill your sacred journey with peace of
          mind.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className=" overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            {/* Package Image */}
            <div className="relative h-64 w-full">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Package Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-gray-700 mb-4">
                {pkg.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                {pkg.description}
              </p>

              {/* Button positioned at bottom */}
              <div className="mt-auto">
                <Button
                  variant="outline"
                  className="border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white transition-colors duration-200 bg-transparent"
                >
                  {pkg.buttonText}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
