import AboutUs from "@/components/AboutUs";
import CustomerReviews from "@/components/CustomerReview";
import GlobalOpportunities from "@/components/Global-Opportunities";
import HeroSection from "@/components/Hero";
import ServicesOverview from "@/components/Services-overview";
import { fetchCompanies, fetchLatestReviews } from "@/lib/api";


export default async function Homepage() {
  const [getReview, getCompany] = await Promise.all([
    fetchLatestReviews(),
    fetchCompanies()
  ]);

  return (
    <div>
      <HeroSection data={getCompany}/>
      <ServicesOverview />
      {/* <OurServices /> */}
      <GlobalOpportunities />
      {getReview?.length > 0 && <CustomerReviews reviews={getReview} />}
      <AboutUs data={getCompany}/>
    </div>
  ) 
}
