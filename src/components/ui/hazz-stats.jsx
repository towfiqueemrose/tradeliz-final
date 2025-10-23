"use client";

import CountUp from "react-countup";

export default function Stats() {
  return (
    <div className="flex justify-between gap-6">
      <div>
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-gray-600">
          <CountUp end={1000} duration={1} />+
        </h1>
        <p className="text-gray-600">
          Pilgrims served with dedication and care, ensuring a fulfilling
          spiritual journey.
        </p>
      </div>
      <div>
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-gray-600">
          <CountUp end={95} duration={1} />%
        </h1>
        <p className="text-gray-600">
          Customer satisfaction rate, reflecting our commitment to excellence in
          service delivery.
        </p>
      </div>
    </div>
  );
}
