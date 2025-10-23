// components/OurServiceList.jsx
"use client";

import Image from "next/image";
import { Plane, GraduationCap, Sparkles } from "lucide-react";
import { EducationalFeatures, TravelFeatures } from "@/Data/data";
import { motion } from "framer-motion";
import Stats from "./ui/hazz-stats";
import VisaStats from "./ui/visa-stats";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function OurServiceList() {
  return (
    <div className="space-y-5">
      {/* Hajj & Umrah */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center"
      >
        <div className="relative h-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src="/hazz.webp"
            alt="Hajj & Umrah"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-5 text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Hajj & Umrah Services
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We organize seamless and spiritually fulfilling Hajj and Umrah packages — guiding you every step with trust, care, and professionalism.
          </p>
          <Stats />
        </div>
      </motion.section>

      {/* Visa Processing */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center md:flex-row-reverse"
      >
        <div className="order-2 md:order-1 relative h-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src="/visa.webp"
            alt="Visa Processing"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-5 text-left order-1 md:order-2">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Visa Processing Assistance
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our team ensures a stress-free visa process by handling documentation, embassy appointments, and submission — quickly and accurately.
          </p>
          <VisaStats />
        </div>
      </motion.section>

      {/* Travel Services */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center"
      >
        <div className="relative h-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src="/plane.webp"
            alt="Travel Services"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-5 text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Travel & Hotel Booking
          </h2>
          <p className="text-gray-600 leading-relaxed">
            From flight reservations to hotel stays, we ensure your travel experience is smooth, affordable, and reliable.
          </p>
          <div className="space-y-3 pt-2">
            {TravelFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-sm transition-all"
              >
                <Plane className="w-5 h-5 text-indigo-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education Consultancy */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center md:flex-row-reverse"
      >
        <div className="order-2 md:order-1 relative h-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src="/education.webp"
            alt="Education Consultancy"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-5 text-left order-1 md:order-2">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Education Consultancy
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We provide expert counseling for studying abroad — from university selection to visa support — making your dream education path a reality.
          </p>
          <div className="space-y-3 pt-2">
            {EducationalFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-sm transition-all"
              >
                <GraduationCap className="w-5 h-5 text-indigo-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
