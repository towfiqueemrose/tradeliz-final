"use client";

import { useState, useRef, useMemo } from "react";
import { createCompany, updateCompany } from "@/lib/api";

export default function CompanyForm({ company }) {
  const isUpdate = Boolean(company);

  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState(company?.description || "");

  const fileInputRef = useRef(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const getFullLogoUrl = (logoPath) => {
    if (!logoPath) return null;
    if (logoPath.startsWith("http://") || logoPath.startsWith("https://")) {
      return logoPath;
    }
    return `${API_URL}/storage/${logoPath}`;
  };

  const initialPreview = useMemo(() => {
    return company?.logo ? getFullLogoUrl(company.logo) : null;
  }, [company?.logo]);

  const [preview, setPreview] = useState(initialPreview);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
    else setPreview(initialPreview);
  };

  const handleDescriptionKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const textarea = e.target;
      const { selectionStart, selectionEnd } = textarea;
      const before = description.slice(0, selectionStart);
      const after = description.slice(selectionEnd);
      const newValue = `${before}\n\n${after}`;
      setDescription(newValue);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = selectionStart + 2;
      }, 0);
    }
  };

  const renderDescriptionPreview = (text) => {
    if (!text) return <p className="text-gray-500">No description yet.</p>;
    const paragraphs = text.split(/\n\s*\n/);
    return paragraphs.map((para, i) => {
      const lines = para.split("\n");
      return (
        <p key={i} className="text-sm text-gray-700 mb-2">
          {lines.map((line, idx) => (
            <span key={idx}>
              {line}
              {idx < lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>
      );
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      const fields = [
        "name",
        "phone",
        "email",
        "total_employees",
        "model",
        "facebook_link",
        "linkedin_link",
        "youtube_link",
        "website",
        "address",
        "mission",
        "vision",
      ];
      fields.forEach((f) => formData.append(f, e.target[f].value));
      formData.append("description", description || "");

      if (fileInputRef.current?.files[0]) {
        formData.append("logo", fileInputRef.current.files[0]);
      }

      let response;
      if (isUpdate) {
        formData.append("_method", "PUT"); // Laravel method spoofing
        response = await updateCompany(company.id, formData);
      } else {
        response = await createCompany(formData);
      }

      const updatedCompany = response.data;

      if (updatedCompany.logo) {
        const newLogoUrl = `${getFullLogoUrl(updatedCompany.logo)}?v=${Date.now()}`;
        setPreview(newLogoUrl);
      }

      alert(`✅ Company ${isUpdate ? "updated" : "created"} successfully!`);
    } catch (err) {
      console.error(err);
      alert(`❌ ${err?.message || "Failed to submit company"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="max-w-3xl mx-auto bg-white shadow-lg p-6 rounded-2xl mb-10"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {isUpdate ? "Update" : "Create"} Company Information
      </h2>

      <input
        name="name"
        placeholder="Name"
        defaultValue={company?.name || ""}
        required
        className="border p-3 rounded w-full mb-4"
      />

      <div className="flex items-center gap-4 mb-4">
        <input
          ref={fileInputRef}
          type="file"
          name="logo"
          accept="image/*"
          onChange={handleFileChange}
          className="border p-3 rounded flex-1"
        />
        <div
          className="flex items-center justify-center border rounded overflow-hidden bg-gray-50"
          style={{ height: 48, width: 48 }}
        >
          {preview ? (
            <img
              src={preview}
              alt="Logo Preview"
              className="h-full w-auto object-contain"
            />
          ) : (
            <div className="text-xs text-gray-400 px-1 text-center">No logo</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { name: "total_employees", type: "number", placeholder: "Total Employees" },
          { name: "phone", type: "text", placeholder: "Phone" },
          { name: "email", type: "email", placeholder: "Email" },
          { name: "model", type: "text", placeholder: "Model" },
          { name: "facebook_link", type: "text", placeholder: "Facebook Link" },
          { name: "linkedin_link", type: "text", placeholder: "LinkedIn Link" },
          { name: "youtube_link", type: "text", placeholder: "YouTube Link" },
          { name: "website", type: "text", placeholder: "Website" },
          { name: "address", type: "text", placeholder: "Address" },
          { name: "mission", type: "text", placeholder: "Mission" },
          { name: "vision", type: "text", placeholder: "Vision" },
        ].map((field) => (
          <input
            key={field.name}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            defaultValue={company?.[field.name] ?? ""}
            className="border p-3 rounded"
            required={field.name === "phone" || field.name === "email" || field.name === "total_employees"}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description_input"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onKeyDown={handleDescriptionKeyDown}
            className="border p-3 rounded w-full h-40 resize-vertical"
          />
          <p className="text-xs text-gray-500 mt-2">
            Press <kbd className="px-1 py-0.5 bg-gray-100 rounded">Enter</kbd> to
            create a new paragraph (Shift+Enter inserts single newline).
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Live Preview
          </label>
          <div className="border p-3 rounded bg-gray-50 h-40 overflow-auto">
            {renderDescriptionPreview(description)}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`${
          loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
        } text-white px-6 py-3 rounded mt-6 w-full font-semibold`}
      >
        {loading ? (isUpdate ? "Updating..." : "Creating...") : isUpdate ? "Update Company" : "Create Company"}
      </button>
    </form>
  );
}
