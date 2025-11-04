import AboutUs from "@/components/AboutUs";
import CustomerReviews from "@/components/CustomerReview";
import GlobalOpportunities from "@/components/Global-Opportunities";
import HeroSection from "@/components/Hero";
import ServicesOverview from "@/components/Services-overview";
import { fetchCompanies, fetchLatestReviews } from "@/lib/api";

export default async function Homepage() {
  const [reviewResponse, companyResponse] = await Promise.all([
    fetchLatestReviews(),
    fetchCompanies()
  ]);

  // `reviewResponse.data` থেকে শুধুমাত্র রিভিউ অ্যারেটি নিন
  const reviews = reviewResponse?.data || [];
  const companies = companyResponse?.data || [];
  const company = companies[0];

  return (
    <div>
      <HeroSection data={company} />
      <ServicesOverview />
      <GlobalOpportunities />
      {reviews.length > 0 && <CustomerReviews reviews={reviews} />}
      <AboutUs data={company} />
    </div>
  );
}
