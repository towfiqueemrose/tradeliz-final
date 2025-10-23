"use client";

import CountUp from "react-countup";

export default function VisaStats() {
  return (
    <div className="flex justify-between gap-6">
      <div>
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-gray-600">
          <CountUp end={98} duration={1} />%
        </h1>
        <p className="text-gray-600">
        Visa applications approved successfully, showcasing our commitment to excellence and client satisfaction.
        </p>
      </div>
      <div>
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-gray-600">
          <CountUp end={45} duration={1} />+
        </h1>
        <p className="text-gray-600">
        Countries supported with our comprehensive visa processing services, making global travel accessible.
        </p>
      </div>
    </div>
  );
}
