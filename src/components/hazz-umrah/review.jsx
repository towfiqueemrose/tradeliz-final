"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { review } from "@/Data/data";
export default function ReviewsSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const reviewsPerPage = 3;
  const totalPages = Math.ceil(review.length / reviewsPerPage);

  const getCurrentReviews = () => {
    const start = currentPage * reviewsPerPage;
    return review.slice(start, start + reviewsPerPage);
  };

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const scrollUp = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const scrollDown = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const getCompanyInitials = (company) => {
    return company
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  const currentReviews = getCurrentReviews();

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-pretty">
            Hear from our satisfied clients about their spiritual journeys with
            Tradeliz Limited.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="relative">
          {totalPages > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-1/2 -translate-x-1/2 -top-12 rounded-full bg-white shadow-lg hover:shadow-xl z-10"
                onClick={scrollUp}
              >
                <ChevronUp className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-1/2 -translate-x-1/2 -bottom-12 rounded-full bg-white shadow-lg hover:shadow-xl z-10"
                onClick={scrollDown}
              >
                <ChevronDown className="h-5 w-5" />
              </Button>
            </>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {currentReviews.map((reviewItem) => (
              <div
                key={reviewItem.id}
                className="bg-white rounded-2xl p-8 shadow-lg relative h-full min-h-[400px] flex flex-col justify-between"
              >
                {/* Company Initials */}
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-gray-900 mb-4">
                    {getCompanyInitials(reviewItem.company)}
                  </div>
                </div>

                {/* Review Text */}
                <div className="flex-grow mb-8 flex items-center justify-center">
                  <p className="text-gray-700 text-center leading-relaxed">
                    {reviewItem.review}
                  </p>
                </div>

                {/* Profile */}
                <div className="flex flex-col items-center mt-auto">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-4">
                    <img
                      src={reviewItem.image || "/placeholder.svg"}
                      alt={reviewItem.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {reviewItem.name}
                  </h4>
                  <p className="text-sm text-gray-600 text-center">
                    {reviewItem.designation}, {reviewItem.company}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Horizontal Navigation Arrows */}
          {totalPages > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 rounded-full bg-white shadow-lg hover:shadow-xl"
                onClick={prevPage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 rounded-full bg-white shadow-lg hover:shadow-xl"
                onClick={nextPage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>

        {/* Pagination Dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentPage ? "bg-gray-900" : "bg-gray-300"
                }`}
                onClick={() => setCurrentPage(index)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
