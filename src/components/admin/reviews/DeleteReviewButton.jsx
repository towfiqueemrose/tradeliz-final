"use client";

import { deleteReview } from "@/lib/api";

export default function DeleteReviewButton({ reviewId }) {
  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this review?")) return;

    try {
      await deleteReview(reviewId);
      alert("Review deleted! Refresh the page to see changes.");
    } catch (err) {
      console.error(err);
      alert("Failed to delete review");
    }
  }

  return (
    <button onClick={handleDelete} className="px-2 py-1 bg-red-600 text-white rounded">
      Delete
    </button>
  );
}
