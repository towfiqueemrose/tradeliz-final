import CompanyCreateForm from "@/components/admin/company/CompanyCreateForm";
import CompanyUpdateForm from "@/components/admin/company/UpdateCompanyForm";
import { fetchCompanies } from "@/lib/api";

export default async function CompanyPage() {
  const companies = await fetchCompanies();
  const company = companies.length > 0 ? companies[0] : null;

  return (
    <div className="max-w-3xl mx-auto mt-10">
      {company ? <CompanyUpdateForm company={company} /> : <CompanyCreateForm />}
    </div>
  );
}
