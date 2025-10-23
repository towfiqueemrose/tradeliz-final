import React from 'react';
import Head from 'next/head';

const PrivacyPolicy = () => {
  const privacySections = [
    {
      id: 1,
      title: 'Introduction',
      content: 'This Privacy Policy describes how Tradeliz Limited collects, uses, and protects the personal information of its customers and users.'
    },
    {
      id: 2,
      title: 'Information We Collect',
      content: 'We may collect personal information such as name, email address, phone number, travel dates, and other details necessary for providing our services.'
    },
    {
      id: 3,
      title: 'How We Use Your Information',
      content: 'We use your information to process your bookings, communicate with you about your orders, and provide you with updates and information related to our services.'
    },
    {
      id: 4,
      title: 'Information Sharing',
      content: 'We may share your information with trusted third-party service providers, such as payment processors and travel agencies, to facilitate the provision of our services.'
    },
    {
      id: 5,
      title: 'Data Security',
      content: 'We implement reasonable security measures to protect your personal information from unauthorized access, use, or disclosure.'
    },
    {
      id: 6,
      title: 'Your Rights',
      content: 'You have the right to access, correct, or delete your personal information. Please contact us to exercise these rights.'
    },
    {
      id: 7,
      title: 'Changes to Policy',
      content: 'We may update this Privacy Policy from time to time. We will post any changes on this page.'
    },
    {
      id: 8,
      title: 'Contact Us',
      content: 'For any questions or concerns regarding this Privacy Policy, please contact us at support@tradeliz.com.'
    }
  ];

  return (
    <>
      <div className="min-h-screen">
        {/* Header */}
        <div className="pt-8">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="space-y-4">
            {privacySections.map((section) => (
              <div key={section.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.id}. {section.title}</h2>
                <p className="text-gray-700 text-justify leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;