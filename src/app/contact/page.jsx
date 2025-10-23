// app/contact/page.js
import ContactForm from "@/components/ContactForm";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { fetchCompanies } from "@/lib/api";

export default async function ContactPage() {
  const companies = await fetchCompanies();
  const company = companies?.[0] || null; // প্রথম কোম্পানি, যদি না থাকে null

  return (
    <div className="py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let’s Connect
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions, feedback, or ideas? Drop us a line — we’re here to help you.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Left: Contact Form */}
          <div className="bg-white border border-[#E91E63] shadow-xl p-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Send a Message
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below and we’ll get back to you as soon as possible.
            </p>
            <ContactForm />
          </div>

          {/* Right: Contact Info + Map */}
          <div className="space-y-5">
            <div className="bg-white border border-[#E91E63] shadow-md p-10 space-y-5">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Contact Information
              </h2>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-4 rounded-full">
                  <FaEnvelope className="text-[#E91E63] text-lg" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Email</p>
                  <p className="text-gray-600">
                    {company?.email || "example@company.com"}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-4 rounded-full">
                  <FaPhone className="text-[#E91E63] text-lg" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Phone</p>
                  <p className="text-gray-600">{company?.phone || "+880 XXXX-XXXXXX"}</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-4 rounded-full">
                  <FaMapMarkerAlt className="text-[#E91E63] text-lg" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Address</p>
                  <p className="text-gray-600">{company?.address || "Dr. Nawab Ali Tower, 24 Purana Paltan, Dhaka-1000, Bangladesh"}</p>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="border border-[#E91E63] overflow-hidden shadow-md h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.329983359555!2d90.4141899750527!3d23.73331538900086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9a6b3bc5d9f%3A0x7a9c2f6aaf1dfc52!2sDr.%20Nawab%20Ali%20Tower%2C%2024%20Purana%20Paltan%2C%20Dhaka%201000!5e0!3m2!1sen!2sbd!4v1698765432100!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 