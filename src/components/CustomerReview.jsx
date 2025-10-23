import { Star, Quote } from "lucide-react";

export default function CustomerReviews({ reviews }) {
  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border border-gray-100 mb-6">
            <Quote className="w-5 h-5 text-[#E91E63]" />
            <span className="text-sm font-semibold text-gray-700">
              Success Stories
            </span>
          </div>

          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our valued clients have
            to say about their experiences with Tradeliz Limited.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${
            reviews && reviews.length === 1 ? "place-items-center" : ""
          }`}
        >
          {reviews && reviews.length > 0 ? (
            reviews.map((testimonial) => (
              <div
                key={testimonial.id}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#E91E63]/20 hover:-translate-y-2 relative max-w-sm w-full"
              >
                {/* Rating */}
                <div className="mb-6">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Testimonial Text */}
                <div className="relative mb-8">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-[#E91E63]/20" />
                  <p className="text-gray-700 leading-relaxed relative z-10">
                    {testimonial.review}
                  </p>
                </div>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E91E63] to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-semibold text-sm">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate">
                      {testimonial.name}
                    </h4>
                    {testimonial.email ? (
                      <p className="text-sm text-[#E91E63] font-medium truncate">
                        {testimonial.email}
                      </p>
                    ) : testimonial.position ? (
                      <p className="text-sm text-[#E91E63] font-medium truncate">
                        {testimonial.position}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#E91E63]/10 transition-colors duration-500 pointer-events-none" />
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No reviews yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
