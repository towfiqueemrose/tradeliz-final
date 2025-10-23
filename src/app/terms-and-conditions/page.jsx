import React from 'react';
import Head from 'next/head';

const TermsAndConditions = () => {
  const terms = [
    {
      id: 1,
      title: 'Acceptance of Terms',
      content: 'By using the Tradeliz Limited website and services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services.'
    },
    {
      id: 2,
      title: 'Services Offered',
      content: 'Tradeliz Limited offers Hajj & Umrah packages, global visa processing, air ticketing, hotel booking, student consultancy, and manpower export services.'
    },
    {
      id: 3,
      title: 'Booking Procedures',
      content: 'Detailed booking procedures for each service are available on the respective service pages. Please review these procedures carefully before making a booking.'
    },
    {
      id: 4,
      title: 'Pricing and Payment',
      content: 'Pricing for services is clearly outlined on the relevant service pages. Payment terms and methods are also detailed on these pages.'
    },
    {
      id: 5,
      title: 'Cancellation Policy',
      content: 'Cancellation policies vary depending on the service. Please refer to the specific service page for details on cancellation fees and procedures.'
    },
    {
      id: 6,
      title: 'Limitation of Liability',
      content: 'Tradeliz Limited is not liable for any indirect, incidental, consequential, or special damages arising from the use of our services.'
    },
    {
      id: 7,
      title: 'Governing Law',
      content: 'These Terms and Conditions are governed by and construed in accordance with the laws of Bangladesh.'
    },
    {
      id: 8,
      title: 'Changes to Terms',
      content: 'Tradeliz Limited reserves the right to modify these Terms and Conditions at any time. Updated terms will be posted on this page.'
    },
    {
      id: 9,
      title: 'Contact Us',
      content: 'For any questions or concerns regarding these Terms and Conditions, please contact us at support@tradeliz.com.'
    }
  ];

  return (
    <>
      <div className="min-h-screen">
        {/* Header */}
        <div className="pt-8">
          <div className="max-w-4xl mx-auto px-4 ">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="space-y-4">
            {terms.map((term) => (
              <div key={term.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">{term.id}. {term.title}</h2>
                <p className="text-gray-700 text-justify leading-relaxed">{term.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;