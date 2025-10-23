"use client";

import { createReview } from "@/lib/api";

export default function CreateReviewForm({ companyId }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      await createReview(formData);
      alert("Review created! Refresh the page to see it.");
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Failed to create review");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-2">
      <input name="name" placeholder="Name" className="w-full p-2 border rounded" required />
      <input name="email" placeholder="Email" type="email" className="w-full p-2 border rounded" />
      <input name="position" placeholder="Position" className="w-full p-2 border rounded" />
      <textarea name="review" placeholder="Review" className="w-full p-2 border rounded" required />
      <input
        name="rating"
        placeholder="Rating 0-5"
        type="number"
        min={0}
        max={5}
        className="w-full p-2 border rounded"
        required
      />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        Create Review
      </button>
    </form>
  );
}
