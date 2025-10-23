import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <div className="flex flex-wrap my-10 justify-center gap-20 font-semibold">
        <Link
          className="py-3 px-5 bg-amber-300 rounded-full"
          href="/admin/company"
        >
          Add/Update Company Profile
        </Link>
        <Link
          className="py-3 px-5 bg-rose-300 rounded-full"
          href="/admin/employees"
        >
          Add/Update Employee
        </Link>
        <Link
          className="py-3 px-5 bg-blue-300 rounded-full"
          href="/admin/package"
        >
          Add/Update package
        </Link>
        <Link
          className="py-3 px-5 bg-cyan-300 rounded-full"
          href="/admin/receive-messages"
        >
          Receive Messages
        </Link>
        <Link
          className="py-3 px-5 bg-emerald-300 rounded-full"
          href="/admin/review-section"
        >
          Review Section
        </Link>
        <Link
          className="py-3 px-5 bg-emerald-300 rounded-full"
          href="/admin/admin-action"
        >
          Admin Section
        </Link>
      </div>
    </div>
  );
}
