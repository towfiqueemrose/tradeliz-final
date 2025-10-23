// src/components/admin/employees/EmployeeForm.jsx
"use client";
import { useState, useEffect, useRef } from "react";
import { createEmployee, updateEmployee } from "@/lib/api";
import { toast } from "sonner";

export default function EmployeeForm({ editingEmployee = null, onSuccess, company = null }) {
  const [name, setName] = useState(editingEmployee?.name || "");
  const [employeeId, setEmployeeId] = useState(editingEmployee?.employee_id || "");
  const [position, setPosition] = useState(editingEmployee?.position || "");
  const [email, setEmail] = useState(editingEmployee?.email || "");
  const [phone, setPhone] = useState(editingEmployee?.phone || "");
  const [experienceYears, setExperienceYears] = useState(editingEmployee?.experience_years || 0);
  const [testimonial, setTestimonial] = useState(editingEmployee?.testimonial || "");
  const [skillsInput, setSkillsInput] = useState((editingEmployee?.skills || []).join(", "));
  const [imagePreview, setImagePreview] = useState(editingEmployee?.image || null);
  const [loading, setLoading] = useState(false);
  const [companyId, setCompanyId] = useState("");
  const fileInputRef = useRef(null);

  // ✅ Company ID automatically set করবে যখন company prop change হবে
  useEffect(() => {
    if (company?.id) {
      setCompanyId(company.id.toString());
      console.log("🏢 Company ID set to:", company.id);
    }
  }, [company]);

  const skillsArray = skillsInput
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

    function handleFileChange(e) {
      const file = e.target.files?.[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) { 
          toast.error("Image size must not exceed 2 MB");
          e.target.value = "";
          setImagePreview(editingEmployee?.image || null);
          return;
        }
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(editingEmployee?.image || null);
      }
    }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!companyId) {
      alert("Company ID is required. Please make sure company data is loaded.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      
      // ✅ Company ID যোগ করা হচ্ছে
      formData.append("company_id", companyId);
      formData.append("name", name);
      formData.append("employee_id", employeeId);
      formData.append("position", position);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("experience_years", experienceYears.toString());
      formData.append("testimonial", testimonial);
      formData.append("skills", JSON.stringify(skillsArray));
      
      if (fileInputRef.current?.files[0]) {
        formData.append("image", fileInputRef.current.files[0]);
      }

      console.log("🚀 Submitting employee data with company_id:", companyId);

      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
      } else {
        await createEmployee(formData);
      }

      alert(editingEmployee ? "Employee updated successfully!" : "Employee created successfully!");
      
      if (onSuccess) {
        onSuccess();
      } else {
        // Reset form
        setName("");
        setEmployeeId("");
        setPosition("");
        setEmail("");
        setPhone("");
        setExperienceYears(0);
        setTestimonial("");
        setSkillsInput("");
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to save employee: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-gray-300 p-6 mb-6 rounded-lg shadow-sm bg-white">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {editingEmployee ? "Edit Employee" : "Add New Employee"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company ID - Auto-filled */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company ID *
          </label>
          <input
            type="text"
            value={companyId}
            readOnly
            className="w-full border border-gray-300 p-3 rounded-lg bg-gray-100 text-gray-700"
          />
          {company && (
            <p className="mt-1 text-sm text-green-600">
              Auto-detected from: <strong>{company.name}</strong>
            </p>
          )}
          {!company && (
            <p className="mt-1 text-sm text-red-600">
              Company data not loaded. Please refresh the page.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Employee ID *
          </label>
          <input
            type="text"
            placeholder="Enter Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position *
          </label>
          <input
            type="text"
            placeholder="Enter position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone
          </label>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Experience (Years)
          </label>
          <input
            type="number"
            min="0"
            placeholder="Years of experience"
            value={experienceYears}
            onChange={(e) => setExperienceYears(parseInt(e.target.value) || 0)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Skills
          </label>
          <input
            type="text"
            placeholder="Enter skills separated by commas (e.g., JavaScript, React, Node.js)"
            value={skillsInput}
            onChange={(e) => setSkillsInput(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {skillsArray.length > 0 && (
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-medium">Skills preview:</span> {skillsArray.join(", ")}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Testimonial
          </label>
          <textarea
            placeholder="Enter employee testimonial or bio"
            value={testimonial}
            onChange={(e) => setTestimonial(e.target.value)}
            rows={4}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile Image
          </label>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleFileChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="mt-1 text-sm text-gray-500">
                Supported formats: JPG, PNG, GIF, WEBP (Max: 2MB)
              </p>
            </div>
            
            {imagePreview && (
              <div className="flex-shrink-0">
                <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="h-24 w-24 object-cover rounded-lg border shadow-sm"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !companyId}
        className={`mt-6 px-6 py-3 rounded-lg font-medium transition-colors ${
          loading || !companyId
            ? "bg-gray-400 cursor-not-allowed text-white"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {loading ? (
          <span className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {editingEmployee ? "Updating..." : "Creating..."}
          </span>
        ) : (
          editingEmployee ? "Update Employee" : "Create Employee"
        )}
      </button>
    </form>
  );
}