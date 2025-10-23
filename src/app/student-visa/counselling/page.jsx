// app/visa-counselling/page.js
"use client";
import Image from "next/image";
import { useState } from "react";
import {
  FaGlobeAmericas,
  FaUserGraduate,
  FaSuitcase,
  FaBriefcase,
  FaPlane,
} from "react-icons/fa";

export default function VisaCounsellingPage() {
  const [faqOpen, setFaqOpen] = useState(null);

  const processSteps = [
    {
      step: "Step 1",
      title: "Book Consultation",
      desc: "Schedule a free consultation with our visa experts.",
    },
    {
      step: "Step 2",
      title: "Document Review",
      desc: "We carefully review your documents and requirements.",
    },
    {
      step: "Step 3",
      title: "Visa Guidance",
      desc: "Our consultants guide you through the application process.",
    },
    {
      step: "Step 4",
      title: "Interview Training",
      desc: "Get mock interview sessions to boost your confidence.",
    },
    {
      step: "Step 5",
      title: "Final Submission",
      desc: "We assist you in submitting your visa with full support.",
    },
  ];

  const visaTypes = [
    {
      icon: <FaUserGraduate />,
      title: "Student Visa",
      desc: "For students aiming to pursue higher education abroad.",
    },
    {
      icon: <FaBriefcase />,
      title: "Work Visa",
      desc: "For professionals seeking international job opportunities.",
    },
    {
      icon: <FaPlane />,
      title: "Tourist Visa",
      desc: "For travelers exploring new countries for leisure.",
    },
    {
      icon: <FaSuitcase />,
      title: "Business Visa",
      desc: "For entrepreneurs and business professionals.",
    },
    {
      icon: <FaGlobeAmericas />,
      title: "PR Guidance",
      desc: "Support for permanent residency applications.",
    },
  ];

  const faqs = [
    {
      q: "What documents are required for visa counselling?",
      a: "It depends on your visa type, but usually includes passport, academic transcripts, proof of funds, and travel history.",
    },
    {
      q: "How long does the counselling process take?",
      a: "Initial counselling takes 30-45 minutes, and the entire process varies based on visa type and country.",
    },
    {
      q: "Do you provide country-specific guidance?",
      a: "Yes, our experts specialize in USA, Canada, UK, Australia, and Schengen visas.",
    },
    {
      q: "What are your service charges?",
      a: "We offer flexible packages starting from $150 depending on the visa type and services required.",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Professional Visa Counselling
            </h1>
            <h4 className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
              Get expert guidance and step-by-step support for your visa
              application. From student to work and travel visas, we're here to
              simplify your journey.
            </h4>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Text Left */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Why Visa Counselling Matters?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Applying for a visa can be a stressful and confusing process. With
            ever-changing immigration policies, it’s easy to make costly
            mistakes. Our expert counsellors ensure you have the right
            documents, prepare you for interviews, and maximize your chances of
            success.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>✅ Avoid common visa rejection mistakes</li>
            <li>✅ Country-specific guidance & requirements</li>
            <li>✅ End-to-end assistance from start to finish</li>
          </ul>
        </div>

        {/* Image Right */}
        <div className="flex justify-end">
          <Image
            src="/new-version/visa-counselling.png"
            alt="Visa Counselling"
            className="rounded-md w-[400px] h-[300px] shadow-lg object-cover"
            width={500}
            height={300}
          />
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Counselling Process</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
              >
                <h3 className="font-bold text-[#E91E63]">{step.step}</h3>
                <p className="mt-2 text-xl font-semibold">{step.title}</p>
                <p className="mt-2 text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Visa Categories We Cover
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {visaTypes.map((visa, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition"
            >
              <div className="text-[#E91E63] text-3xl">{visa.icon}</div>
              <h3 className="mt-4 font-bold text-xl">{visa.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{visa.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-4">
                <button
                  className="flex justify-between items-center w-full"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                >
                  <span className="font-semibold">{item.q}</span>
                  <span>{faqOpen === i ? "-" : "+"}</span>
                </button>
                {faqOpen === i && (
                  <p className="mt-2 text-gray-600">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
