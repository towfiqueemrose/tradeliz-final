"use client";

import { useState } from "react";
import PackageForm from "./PackageForm";

export default function PackagesList({ packages, company }) {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div>
      {packages.length === 0 ? (
        <p className="text-gray-600">No packages found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="border rounded-lg p-5 shadow bg-white relative"
            >
              {pkg.image && (
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL}/storage/${pkg.image}`}
                  alt={pkg.name}
                  className="w-full h-40 object-cover rounded mb-3"
                />
              )}

              <h3 className="text-lg font-semibold text-gray-800">
                {pkg.name}
              </h3>
              <p className="text-gray-600 text-sm my-2">{pkg.description}</p>
              <p className="text-gray-700 text-sm">
                💰 <strong>${pkg.price}</strong> — {pkg.duration} days
              </p>

              <button
                onClick={() => setSelectedPackage(pkg)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 🧩 Modal Overlay */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-4">
              Update Package - {selectedPackage.name}
            </h2>

            <PackageForm
              editingPackage={selectedPackage}
              company={company}
              onSuccess={() => setSelectedPackage(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
