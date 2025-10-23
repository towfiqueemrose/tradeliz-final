import { fetchContacts } from "@/lib/api";
import { FaEnvelope } from "react-icons/fa";

export default async function ReceiveMessagePage() {
  // Laravel API থেকে contacts fetch
  const contactsData = await fetchContacts();
  const contacts = contactsData?.data || contactsData || [];

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Contact Details
        </h1>

        {contacts.length === 0 ? (
          <p className="text-gray-600 text-center">No contacts found.</p>
        ) : (
          <ul className="space-y-4">
            {contacts.map((contact) => (
              <li
                key={contact.id}
                className="bg-white border border-[#E91E63] shadow-md p-4 rounded-md"
              >
                {/* Top section: Name + Email */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3">
                  <span className="text-lg font-semibold text-gray-800">
                    {contact.name}
                  </span>
                  {contact.email && (
                    <span className="flex items-center text-gray-600 gap-1 mt-1 sm:mt-0">
                      <FaEnvelope className="text-[#E91E63]" /> {contact.email}
                    </span>
                  )}
                </div>

                {/* Bottom section: Message / Description */}
                <p className="text-gray-700 whitespace-pre-wrap">
                  {contact.description}
                </p>

                {/* Optional: Created at */}
                <p className="text-sm text-gray-400 mt-2">
                  {contact.created_at}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
