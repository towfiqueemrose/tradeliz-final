import { Building2, Users, MapPin, Phone, Mail, Globe, Briefcase, Award, CreditCard, User } from 'lucide-react';
import { fetchChairmain, fetchCompanies, fetchDirectors } from '@/lib/api';

export const dynamic = "force-dynamic";

export default async function CompanyPage() {
  const [getCompany, getDirectors, getChairmain] = await Promise.all([
    fetchCompanies(),
    fetchDirectors(),
    fetchChairmain(),
  ]);

  // Get first company or use fallback
  const company = getCompany?.[0] || {
    name: 'Company Name',
    mission: 'Mission not available',
    vision: 'Vision not available',
    description: 'Description not available',
    phone: 'Phone not available',
    email: 'Email not available',
    website: 'Website not available',
    address: 'Address not available',
    facebook_link: null,
    linkedin_link: null,
    youtube_link: null,
    total_employees: 0
  };

  // Get chairman or use fallback
  const chairman = getChairmain?.[0] || {
    name: 'Chairman Name',
    position: 'Chairman',
    phone: 'Phone not available',
    email: 'Email not available'
  };

  // Get directors or use fallback
  const directors = getDirectors || [{
    name: 'Director Name',
    position: 'Director',
    phone: 'Phone not available',
    email: 'Email not available'
  }];


  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#E91E63] to-purple-500 rounded-xl shadow-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-3">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{company.name}</h1>
              <p className="text-blue-100 mt-1">Premier Consultancy & Travel Services</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm text-blue-100">Total Employees</span>
              <p className="font-semibold">{company.total_employees || 'Not specified'}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm text-blue-100">Business Model</span>
              <p className="font-semibold">{company.model || 'Manpower'}</p>
            </div>
          </div>
        </div>

        {/* Company Description */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About Us</h2>
          <p className="text-gray-700 leading-relaxed">{company.description}</p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{company.mission}</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-purple-600 p-2 rounded-lg">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{company.vision}</p>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-800">Leadership</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {/* Chairman */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-xl border border-indigo-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-600 p-2 rounded-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">
                  {chairman.position}
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-800">{chairman.name}</p>
              {chairman.phone && (
                <p className="text-gray-600 mt-1">{chairman.phone}</p>
              )}
              {chairman.email && (
                <a href={`mailto:${chairman.email}`} className="text-blue-600 hover:underline text-sm">
                  {chairman.email}
                </a>
              )}
            </div>

            {/* Managing Director */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                  Managing Director
                </span>
              </div>
              {directors.length > 0 ? (
                <>
                  <p className="text-lg font-semibold text-gray-800">{directors[0].name}</p>
                  {directors[0].phone && (
                    <p className="text-gray-600 mt-1">{directors[0].phone}</p>
                  )}
                  {directors[0].email && (
                    <a href={`mailto:${directors[0].email}`} className="text-blue-600 hover:underline text-sm">
                      {directors[0].email}
                    </a>
                  )}
                </>
              ) : (
                <p className="text-gray-600">Information not available</p>
              )}
            </div>
          </div>

          {/* Directors List */}
          {directors.length > 1 && (
            <div className="mt-4 bg-gray-50 p-5 rounded-xl border border-gray-200">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide block mb-2">
                Board of Directors
              </span>
              <div className="grid md:grid-cols-2 gap-3">
                {directors.slice(1).map((director, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                    <div>
                      <p className="font-semibold text-gray-800">{director.name}</p>
                      <p className="text-sm text-gray-600">{director.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Contact & Location Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Office Location */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-green-100 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Office Location</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{company.address}</p>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Phone className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Contact Details</h3>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500">Telephone</span>
                <p className="text-gray-800">{company.phone}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Email</span>
                <a 
                  href={`mailto:${company.email}`} 
                  className="text-blue-600 hover:text-blue-700 hover:underline block"
                >
                  {company.email}
                </a>
              </div>
              <div>
                <span className="text-sm text-gray-500">Website</span>
                <a 
                  href={company.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 hover:text-blue-700 hover:underline block"
                >
                  {company.website}
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}