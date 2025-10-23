'use client';

import { useState } from 'react';

export default function EmbassySupportClient({ countries, requiredDocuments, processSteps }) {
  const [activeTab, setActiveTab] = useState('documents');
  const [selectedCountry, setSelectedCountry] = useState('usa');

  const currentCountry = countries[selectedCountry];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-[#E91E63]">Embassy Support</h1>
          <p className="mt-2 text-gray-600">
            Find embassy information, required documents, and application process for your student visa
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Improved Country Selector with single icon */}
        <div className="mb-8">
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
            Select Destination Country
          </label>
          <div className="relative">
            <select
              id="country"
              name="country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="block w-full pl-3 pr-10 py-3 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-[#E91E63] sm:text-sm rounded-md bg-white shadow-sm appearance-none"
            >
              <option value="usa">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="canada">Canada</option>
              <option value="australia">Australia</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'documents', label: 'Required Documents' },
                { id: 'embassy-info', label: 'Embassy Information' },
                { id: 'process', label: 'Application Process' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-[#E91E63] text-[#E91E63]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div>
              <div className="flex items-center mb-6">
                <div className="w-2 h-8 bg-[#E91E63] rounded-full mr-3"></div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  Required Documents for {currentCountry.name}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requiredDocuments.map((doc, index) => (
                  <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{doc}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">Important Note</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>
                        Additional documents may be required based on your specific circumstances. 
                        Please check with the embassy for the most up-to-date requirements. 
                        All documents must be in English or accompanied by certified translations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Embassy Info Tab */}
          {activeTab === 'embassy-info' && (
            <div>
              <div className="flex items-center mb-6">
                <div className="w-2 h-8 bg-[#E91E63] rounded-full mr-3"></div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  Embassy of {currentCountry.name} in Bangladesh
                </h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 text-gray-400 mr-3 mt-0.5">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Address</p>
                          <p className="text-gray-800">{currentCountry.embassyAddress}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 text-gray-400 mr-3 mt-0.5">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Telephone</p>
                          <p className="text-gray-800">{currentCountry.contact}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 text-gray-400 mr-3 mt-0.5">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Email</p>
                          <p className="text-gray-800">{currentCountry.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 text-gray-400 mr-3 mt-0.5">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Working Hours</p>
                          <p className="text-gray-800">{currentCountry.workingHours}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Process Tab */}
          {activeTab === 'process' && (
            <div>
              <div className="flex items-center mb-6">
                <div className="w-2 h-8 bg-[#E91E63] rounded-full mr-3"></div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  Student Visa Application Process for {currentCountry.name}
                </h2>
              </div>
              
              <div className="space-y-8">
                {processSteps.map((step, index) => (
                  <div key={step.step} className="flex">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-12 h-8 rounded-full bg-[#E91E63] bg-opacity-10 border-2 border-[#E91E63] flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{step.step}</span>
                      </div>
                      {index < processSteps.length - 1 && (
                        <div className="w-0.5 h-full bg-[#E91E63] bg-opacity-30 mt-2"></div>
                      )}
                    </div>
                    <div className="pb-3 flex-1">
                      <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                        <p className="text-gray-600 mb-3">{step.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Estimated time: {step.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-yellow-800">Processing Time Notice</h3>
                    <div className="mt-2 text-sm text-yellow-700">
                      <p>
                        Visa processing times may vary based on the time of year and application volume. 
                        We recommend applying at least 3-4 months before your intended travel date.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}