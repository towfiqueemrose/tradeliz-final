"use client";

import { useState, useEffect } from "react";
import { createPackage, updatePackage } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { X, Plus, Edit } from "lucide-react";

export default function PackageFormModal({ companyId, existingPackage }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    benefits: "",
    package_details: "",
    price: "",
    duration: "",
    is_featured: false,
    is_active: true,
    image: null,
  });

  const isEdit = !!existingPackage;

  useEffect(() => {
    if (existingPackage) {
      setForm({
        name: existingPackage.name || "",
        slug: existingPackage.slug || "",
        description: existingPackage.description || "",
        benefits: existingPackage.benefits?.join(", ") || "",
        package_details: existingPackage.package_details?.join(", ") || "",
        price: existingPackage.price || "",
        duration: existingPackage.duration || "",
        is_featured: existingPackage.is_featured || false,
        is_active: existingPackage.is_active || false,
        image: null,
      });
    }
  }, [existingPackage]);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setForm({
      ...form,
      name: value,
      slug: value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    });
  };

  const parseArray = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      const benefitsArr = parseArray(form.benefits);
      const detailsArr = parseArray(form.package_details);

      formData.append("company_id", companyId);
      formData.append("name", form.name);
      formData.append("slug", form.slug);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("duration", form.duration);
      formData.append("is_featured", form.is_featured ? "1" : "0");
      formData.append("is_active", form.is_active ? "1" : "0");
      if (form.image) formData.append("image", form.image);

      benefitsArr.forEach((b, i) => formData.append(`benefits[${i}]`, b));
      detailsArr.forEach((d, i) => formData.append(`package_details[${i}]`, d));

      if (isEdit) {
        await updatePackage(existingPackage.id, formData);
        alert("✅ Package updated successfully");
      } else {
        await createPackage(formData);
        alert("✅ Package created successfully");
      }

      setShowModal(false);
      window.location.reload();
    } catch (error) {
      console.error("❌ Error submitting form:", error);
      alert(error.message);
    }
  };

  return (
    <>
      {isEdit ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1"
        >
          <Edit size={16} /> Edit
        </Button>
      ) : (
        <Button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2"
        >
          <Plus size={16} /> Add Package
        </Button>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl w-full max-w-4xl relative overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition"
            >
              <X size={22} />
            </button>

            <h2 className="text-2xl font-semibold mb-6 border-b pb-2">
              {isEdit ? "Edit Package" : "Create New Package"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 max-h-[75vh] overflow-y-auto pr-2"
            >
              <div className="grid md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleNameChange}
                    className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="block mb-1 font-medium">Slug</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      const cleanValue = e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9-]/g, ""); // শুধুমাত্র a-z, 0-9, - থাকবে
                      setForm({ ...form, slug: cleanValue });
                    }}
                    placeholder="example-slug"
                    className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block mb-1 font-medium">Description</label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Benefits */}
              <div>
                <label className="block mb-1 font-medium">
                  Benefits{" "}
                  <span className="text-gray-500 text-sm">
                    (comma separated)
                  </span>
                </label>
                <input
                  type="text"
                  value={form.benefits}
                  onChange={(e) =>
                    setForm({ ...form, benefits: e.target.value })
                  }
                  placeholder="e.g. Fast delivery, 24/7 support, Money-back guarantee"
                  className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Package Details */}
              <div>
                <label className="block mb-1 font-medium">
                  Package Details{" "}
                  <span className="text-gray-500 text-sm">
                    (comma separated)
                  </span>
                </label>
                <input
                  type="text"
                  value={form.package_details}
                  onChange={(e) =>
                    setForm({ ...form, package_details: e.target.value })
                  }
                  placeholder="e.g. 10GB Storage, 5 Users, Unlimited Emails"
                  className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Price */}
                <div>
                  <label className="block mb-1 font-medium">Price ($)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block mb-1 font-medium">Duration</label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Image */}
              <div>
                <label className="block mb-1 font-medium">Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files[0] })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 mt-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm({ ...form, is_featured: e.target.checked })
                    }
                  />
                  Featured
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) =>
                      setForm({ ...form, is_active: e.target.checked })
                    }
                  />
                  Active
                </label>
              </div>

              {/* Submit Button */}
              <div className="sticky bottom-0 bg-white dark:bg-gray-900 pt-4 pb-2">
                <Button
                  type="submit"
                  className="w-full py-3 text-lg font-semibold rounded-xl"
                >
                  {isEdit ? "Update Package" : "Create Package"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
