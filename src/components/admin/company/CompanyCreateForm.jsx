"use client";

import { useState, useRef } from "react";
import { createCompany } from "@/lib/api";

export default function CompanyCreateForm() {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  }

  // Enter key creates new paragraph
  function handleDescriptionKeyDown(e) {
    if (e.key === "Enter") {
      if (e.shiftKey) return; // Shift+Enter = single newline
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
  }

  function renderDescriptionPreview(text) {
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
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    formData.set("description", description);

    try {
      await createCompany(formData);
      alert("✅ Company created successfully!");
      window.location.reload();
    } catch (err) {
      alert(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="max-w-3xl mx-auto bg-white shadow-md p-6 rounded-2xl mb-10"
    >
      <h2 className="text-xl font-semibold mb-4">Add New Company</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" placeholder="Name" required className="border p-2 rounded" />
        <div className="flex items-center gap-4">
          <input
            ref={fileInputRef}
            type="file"
            name="logo"
            required
            accept="image/*"
            onChange={handleFileChange}
            className="border p-2 rounded flex-1"
          />
          <div className="border rounded overflow-hidden" style={{ width: 48, height: 48 }}>
            {preview ? (
              <img src={preview} alt="Logo Preview" style={{ width: "auto", height: "100%" }} />
            ) : (
              <div className="text-xs text-gray-400 px-1">No logo</div>
            )}
          </div>
        </div>
        <input name="total_employees" type="number" placeholder="Total Employees" required className="border p-2 rounded" />
        <input name="phone" placeholder="Phone" required className="border p-2 rounded" />
        <input name="email" type="email" placeholder="Email" required className="border p-2 rounded" />
        <input name="model" placeholder="Model" className="border p-2 rounded" />
        <input name="facebook_link" placeholder="Facebook Link" className="border p-2 rounded" />
        <input name="facebook_link" placeholder="Facebook Link" className="border p-2 rounded" />
        <input name="mission" placeholder="Mission" className="border p-2 rounded" />
        <input name="vision" placeholder="Vision" className="border p-2 rounded" />
        <input name="youtube_link" placeholder="YouTube Link" className="border p-2 rounded" />
        <input name="website" placeholder="Website" className="border p-2 rounded" />
        <input name="address" placeholder="Address" className="border p-2 rounded" />
      </div>

      {/* Description + live preview */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            name="description_input"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onKeyDown={handleDescriptionKeyDown}
            className="border p-2 rounded w-full h-40 resize-vertical"
          />
          <p className="text-xs text-gray-500 mt-1">
            Press <kbd className="px-1 py-0.5 bg-gray-100 rounded">Enter</kbd> to create a new paragraph (Shift+Enter = single newline).
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Live Preview</label>
          <div className="border p-2 rounded bg-gray-50 h-40 overflow-auto">
            {renderDescriptionPreview(description)}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"} text-white px-5 py-2 rounded mt-4 w-full font-semibold`}
      >
        {loading ? "Saving..." : "Save Company"}
      </button>
    </form>
  );
}
