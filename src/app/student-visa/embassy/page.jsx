// pages/student-visa/embassy-support.js

import EmbassySupportClient from '@/components/student-visa/embassy';

// Server-side data fetching
async function getEmbassyData() {
  // In a real application, this would be an API call or database query
  const countries = {
    usa: {
      name: 'United States',
      embassyAddress: 'Baridhara, Dhaka',
      contact: '+880-2-5566-2000',
      email: 'dhaka@usembassy.gov',
      workingHours: 'Sun-Thu, 8:00 AM - 4:30 PM',
      website: 'https://bd.usembassy.gov'
    },
    uk: {
      name: 'United Kingdom',
      embassyAddress: 'United Nations Road, Baridhara, Dhaka',
      contact: '+880-2-5566-2000',
      email: 'bd.consular@fco.gov.uk',
      workingHours: 'Sun-Thu, 8:00 AM - 4:00 PM',
      website: 'https://www.gov.uk/world/bangladesh'
    },
    canada: {
      name: 'Canada',
      embassyAddress: 'Gulshan, Dhaka',
      contact: '+880-2-5566-2000',
      email: 'dhaka@international.gc.ca',
      workingHours: 'Sun-Thu, 8:30 AM - 4:30 PM',
      website: 'https://www.canada.ca/bangladesh'
    },
    australia: {
      name: 'Australia',
      embassyAddress: '184 Gulshan Avenue, Dhaka',
      contact: '+880-2-881-3101',
      email: 'immigration.dhaka@dfat.gov.au',
      workingHours: 'Sun-Thu, 8:30 AM - 4:30 PM',
      website: 'https://bangladesh.embassy.gov.au'
    }
  };

  const requiredDocuments = [
    'Valid Passport (minimum 6 months validity)',
    'Completed Visa Application Form',
    'Recent Passport-sized Photographs (35x45mm)',
    'University Acceptance Letter',
    'Financial Documents (Bank statements, sponsorship letters)',
    'Academic Transcripts and Certificates',
    'English Proficiency Test Results (IELTS/TOEFL)',
    'Medical Examination Certificate',
    'Police Clearance Certificate',
    'Visa Application Fee Receipt'
  ];

  const processSteps = [
    { 
      step: 1, 
      title: 'Document Preparation', 
      description: 'Collect and verify all required documents',
      duration: '1-2 weeks'
    },
    { 
      step: 2, 
      title: 'Application Submission', 
      description: 'Submit your visa application online or at embassy',
      duration: '1 day'
    },
    { 
      step: 3, 
      title: 'Biometrics', 
      description: 'Provide your biometric information at designated center',
      duration: '1 day'
    },
    { 
      step: 4, 
      title: 'Interview', 
      description: 'Attend visa interview if required by embassy',
      duration: '30-60 minutes'
    },
    { 
      step: 5, 
      title: 'Decision', 
      description: 'Wait for visa processing and decision',
      duration: '2-8 weeks'
    }
  ];

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));

  return {
    countries,
    requiredDocuments,
    processSteps
  };
}

export default async function EmbassySupport() {
  const embassyData = await getEmbassyData();

  return (
    <>
      <EmbassySupportClient 
        countries={embassyData.countries}
        requiredDocuments={embassyData.requiredDocuments}
        processSteps={embassyData.processSteps}
      />
    </>
  );
}