import { fetchCompanies } from "@/lib/api";

export default async function Footer() {
  const companies = await fetchCompanies();
  const company = companies.length > 0 ? companies[0] : null;

  return (
    <footer className="bg-gray-50 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* ✅ Social Media Section */}
        {(company?.facebook_link || company?.linkedin_link || company?.youtube_link) && (
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-gray-700 font-medium">Follow Us On:</h1>

              <div className="flex gap-4">
                {/* ✅ Facebook */}
                {company?.facebook_link && (
                  <a
                    href={company.facebook_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="hover:opacity-80 transition"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                    >
                      <title>Facebook</title>
                      <path
                        fill="#0866FF"
                        d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 
                        1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 
                        0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 
                        26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 
                        1.686 0 0 0-.679.622c-.258.42-.374.995-.374 
                        1.752v1.297h3.919l-.386 2.103-.287 
                        1.564h-3.246v8.245C19.396 23.238 
                        24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 
                        5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
                      />
                    </svg>
                  </a>
                )}

                {/* ✅ LinkedIn */}
                {company?.linkedin_link && (
                  <a
                    href={company.linkedin_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:opacity-80 transition"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                    >
                      <title>LinkedIn</title>
                      <path
                        fill="#0A66C2"
                        d="M20.452 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 
                        0-2.136 1.445-2.136 2.939v5.667H9.354V9h3.414v1.561h.048c.476-.9 
                        1.637-1.852 3.367-1.852 3.6 0 4.268 2.37 
                        4.268 5.455v6.288zM5.337 7.433a2.062 2.062 
                        0 1 1 0-4.124 2.062 2.062 0 0 1 
                        0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 
                        0H1.771C.792 0 0 .774 0 
                        1.729v20.542C0 23.227.792 24 
                        1.771 24h20.451C23.2 24 24 
                        23.227 24 22.271V1.729C24 
                        .774 23.2 0 22.225 0z"
                      />
                    </svg>
                  </a>
                )}

                {/* ✅ YouTube */}
                {company?.youtube_link && (
                  <a
                    href={company.youtube_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="hover:opacity-80 transition"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                    >
                      <title>YouTube</title>
                      <path
                        fill="#FF0000"
                        d="M23.498 6.186a3.016 3.016 0 0 
                        0-2.122-2.136C19.505 3.545 
                        12 3.545 12 3.545s-7.505 
                        0-9.377.505A3.017 3.017 0 
                        0 0 .502 6.186C0 8.07 0 12 
                        0 12s0 3.93.502 
                        5.814a3.016 3.016 0 0 0 
                        2.122 2.136c1.871.505 
                        9.376.505 9.376.505s7.505 
                        0 9.377-.505a3.015 3.015 
                        0 0 0 2.122-2.136C24 
                        15.93 24 12 24 
                        12s0-3.93-.502-5.814zM9.545 
                        15.568V8.432L15.818 
                        12l-6.273 3.568z"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Copyright Section */}
        <div className="mt-6 border-t border-gray-200 pt-4 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
          <p className="text-sm text-gray-600">
            Copyright © 2025 {company?.name || "Tradeliz"} Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="/terms-and-conditions"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Terms & Conditions
            </a>
            <a
              href="/privacy-policy"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
