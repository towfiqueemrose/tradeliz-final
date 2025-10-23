import EmployeeForm from "@/components/admin/employees/EmployeeForm";
import EmployeeTable from "@/components/admin/employees/EmployeeTable";
import { fetchCompanies, fetchEmployees } from "@/lib/api";

export default async function EmployeesPage({ searchParams }) {
  const params = await searchParams;
  const search = params?.search || "";
  const page = parseInt(params?.page || 1, 10);

  const employeesData = await fetchEmployees(search, page);
  const companies = await fetchCompanies();
  const company = companies.length > 0 ? companies[0] : null;

  // ✅ Handle both array and object responses
  let employees = [];
  if (Array.isArray(employeesData)) {
    employees = employeesData;
  } else if (employeesData?.data && Array.isArray(employeesData.data)) {
    employees = employeesData.data;
  }

  console.log("📊 Final Employees:", employees);

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Employee Management</h1>
      {/* ✅ Client-side table for list, edit, delete */}
      <EmployeeTable
        initialEmployees={employees}
        company={company}
      />
      {/* Company Info Display */}
      {company && (
        <div className="my-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Company:</span> {company.name} 
            <span className="ml-4 font-semibold">ID:</span> {company.id}
          </p>
        </div>
      )}

      {/* ✅ Client-side form for create */}
      <EmployeeForm company={company} />


    </div>
  );
}