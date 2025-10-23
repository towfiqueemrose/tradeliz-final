"use client";
import { useState } from "react";
import PackageForm from "@/components/admin/package/PackageForm";
import { fetchPackages } from "@/lib/api";

export default function PackagesClient({ packages: initialPackages, companies }) {
  const [packages, setPackages] = useState(initialPackages || []);
  const [editingPackage, setEditingPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const company = companies?.[0] || null;

  const openModal = (pkg = null) => {
    setEditingPackage(pkg);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingPackage(null);
    setIsModalOpen(false);
  };

  const handleSuccess = async () => {
    try {
      const updatedPackages = await fetchPackages();
      setPackages(updatedPackages);
    } catch (error) {
      console.error("Failed to fetch updated packages:", error);
    } finally {
      closeModal();
    }
  };

  return (
    <>
      {/* Add New Package Button */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          onClick={() => openModal(null)}
        >
          Add Package
        </button>
      </div>

      {/* Packages List */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        {packages.length === 0 ? (
          <p className="text-gray-600">No packages found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="border p-4 rounded-lg shadow hover:shadow-lg transition relative"
              >
                <img
                  src={pkg?.image ? pkg.image : "/placeholder.png"}
                  alt={pkg.name}
                  className="h-40 w-full object-cover rounded mb-2"
                />
                <h3 className="font-bold text-lg">{pkg.name}</h3>
                <p className="text-gray-600">{pkg.description}</p>
                <p className="mt-1 font-medium">Price: ${pkg.price || "N/A"}</p>
                <p className="mt-1 text-sm text-gray-500">Duration: {pkg.duration || "N/A"}</p>

                {pkg.benefits?.length > 0 && (
                  <ul className="mt-2 text-sm text-gray-700 list-disc list-inside">
                    {pkg.benefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {/* Edit Button */}
                <button
                  className="absolute top-2 right-2 bg-pink-600 hover:bg-pink-500 text-white px-5 py-3 rounded text-sm"
                  onClick={() => openModal(pkg)}
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg w-full max-w-3xl h-[90vh] overflow-y-auto p-6 relative shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-2xl font-bold"
              onClick={closeModal}
            >
              &times;
            </button>

            {/* Form */}
            <PackageForm
              editingPackage={editingPackage}
              company={company}
              onSuccess={handleSuccess}
            />
          </div>
        </div>
      )}
    </>
  );
}
