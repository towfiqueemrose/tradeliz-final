import CreateReviewForm from "@/components/admin/reviews/CreateReviewForm";
import DeleteReviewButton from "@/components/admin/reviews/DeleteReviewButton";
import { fetchLatestReviews } from "@/lib/api";

export default async function ReviewsPage() {
  // API থেকে ডেটা ফেচ করুন
  const result = await fetchLatestReviews();
  // শুধুমাত্র `data` অ্যারেটি ব্যবহার করুন
  const reviews = result.data || [];

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Reviews</h1>
      {/* Create Review Form */}
      <CreateReviewForm companyId={1} />
      {/* Latest Reviews */}
      {reviews.length > 0 ? (
        <ul className="space-y-2">
          {reviews.map((r) => (
            <li key={r.id} className="p-2 border rounded flex justify-between items-start">
              <div>
                <p className="font-semibold">{r.name} ({r.rating}/5)</p>
                <p>{r.review}</p>
              </div>
              <DeleteReviewButton reviewId={r.id} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No reviews found.</p>
      )}
    </div>
  );
}
