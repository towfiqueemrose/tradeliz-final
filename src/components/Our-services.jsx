// components/OurServices.jsx
import OurServiceList from "./OurServiceList";

export default function OurServices() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      {/* Header */}
      <div className="text-center space-y-3 mb-16">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Our Services
        </h3>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
          Reliable & Professional Solutions
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
          We deliver trusted, efficient, and modern services designed to simplify your journey — from travel to education.
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-10"></div>

      <OurServiceList />
    </section>
  );
}