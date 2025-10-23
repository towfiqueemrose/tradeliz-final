import PackageDeleteButton from "@/components/admin/package/PackageDeleteButton";
import PackageFormModal from "@/components/admin/package/PackageForm";
import { fetchPackages, fetchCompanies } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function PackagesPage() {
  const [packages, companies] = await Promise.all([
    fetchPackages(),
    fetchCompanies(),
  ]);

  const company = companies?.[0] || null;

  return (
    <div className="p-6">
      {/* 🔔 সতর্কবার্তা */}
      <div className="mb-6 p-4 border border-red-300 bg-red-100 text-red-800 rounded-lg">
        <h2 className="font-semibold text-lg mb-1">⚠️ গুরুত্বপূর্ণ নির্দেশনা</h2>
        <p>
          অনুগ্রহ করে প্রতিটি প্যাকেজের জন্য নিচের সঠিক <span className="font-semibold">slug</span> ব্যবহার করুন:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li><strong>Deluxe Hajj Package:</strong> <code>deluxe-hajj-package</code></li>
          <li><strong>Standard Hajj Package:</strong> <code>standard-hajj-package</code></li>
          <li><strong>Economy Hajj Package:</strong> <code>economy-hajj-package</code></li>
        </ul>
        <p className="mt-2 font-medium">
          অন্যথায় ওয়েবসাইটে সমস্যা হতে পারে বা সঠিকভাবে কাজ নাও করতে পারে।
        </p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Packages</h1>
        <PackageFormModal companyId={company?.id} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="border rounded-xl shadow-sm p-4 bg-white dark:bg-gray-800"
          >
            <h2 className="font-semibold text-lg mb-2">{pkg.name}</h2>
            <p className="text-sm text-gray-600 mb-2">
              Duration: {pkg.duration || "N/A"}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              Price: {pkg.price ? `$${pkg.price}` : "Free"}
            </p>

            {pkg.image && (
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-40 object-cover rounded-lg mb-2"
              />
            )}

            <div className="flex justify-between mt-3">
              <PackageFormModal companyId={company?.id} existingPackage={pkg} />
              <PackageDeleteButton id={pkg.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
