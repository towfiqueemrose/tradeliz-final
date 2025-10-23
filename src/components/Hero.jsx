import Image from "next/image";

export default function Hero({ data }) {
  const company = Array.isArray(data) ? data[0] : data;

  return (
    <main className="max-w-7xl mx-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {company?.description ? (
            <p className="text-lg text-gray-600 leading-relaxed text-justify">
              {company.description}
            </p>
          ) : (
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Unlock Your{" "}
                <span className="text-[#E91E63] block">Global Opportunities</span>
                with Us
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed text-justify">
              Tradeliz Limited is dedicated to creating seamless pathways for individuals seeking global opportunities. Whether you are planning to pursue higher education abroad, secure a work visa, or embark on a spiritual journey like Hajj or Umrah, our expert team provides comprehensive guidance tailored to your needs. From meticulous documentation and personalized consultancy to visa processing and pre-departure preparation, we ensure a smooth and stress-free experience. With a strong commitment to integrity, professionalism, and excellence, Tradeliz empowers clients to transform their aspirations into tangible achievements, fostering personal growth, global exposure, and lifelong memories.
            </p>
            </div>
          )}

          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/new-version/hero-image.webp"
              alt="Four diverse young people sitting together outdoors, smiling and enjoying time together"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
