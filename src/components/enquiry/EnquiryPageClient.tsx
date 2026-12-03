"use client";

import { Reviews } from "@/components/sections/Reviews";
import { motion } from "framer-motion";
import { useState } from "react";
import EnquiryForm from "./EnquiryForm";

const services = [
  {
    number: "01",
    title: "Temple Tours",
    description:
      "Visit Ramanathaswamy Temple and nearby spiritual destinations comfortably with our dedicated temple tour taxis.",
  },
  {
    number: "02",
    title: "Outstation Travel",
    description:
      "Travel from Rameshwaram to Madurai, Kanyakumari and other cities with reliable long distance taxi services.",
  },
  {
    number: "03",
    title: "Airport Transfers",
    description:
      "Convenient airport taxi services to Madurai Airport with punctual drivers and comfortable vehicles.",
  },
];

const faqs = [
  {
    question: "Do you provide taxi services in Rameshwaram?",
    answer:
      "Yes, Island Cabs offers reliable taxi services in Rameshwaram including temple tours and sightseeing trips.",
  },
  {
    question: "Can I book a taxi from Rameshwaram to Madurai?",
    answer:
      "Yes, we provide comfortable taxi services from Rameshwaram to Madurai with experienced drivers.",
  },
  {
    question: "Do you offer taxis to Kanyakumari?",
    answer:
      "Yes, Island Cabs provides outstation taxi services from Rameshwaram to Kanyakumari and nearby destinations.",
  },
  {
    question: "How soon will you respond to my enquiry?",
    answer:
      "We typically respond quickly during working hours. For urgent bookings, call or WhatsApp us directly.",
  },
];

export default function EnquiryPageClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      {/* ENQUIRY FORM — first thing on the page */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#eef2ff] via-white to-[#e0e7ff]">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="text-[var(--accent)] font-semibold uppercase text-sm tracking-wider">
              Enquiry
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold font-heading text-[var(--text)]">
              Tell us about your trip
            </h1>
            <p className="mt-4 text-[var(--text)]/70 max-w-xl mx-auto">
              Share a few details below and Island Cabs will get back to you
              with the right cab for your journey.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-10 bg-white rounded-3xl shadow-xl p-8 md:p-12"
          >
            <EnquiryForm variant="page" />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            Our Cab Services
          </h2>
          <p className="mt-6 text-[var(--text)]/70 max-w-2xl mx-auto">
            Flexible transportation for tourists, pilgrims and business
            travelers across Tamil Nadu.
          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16 text-left">
            {services.map((service) => (
              <div
                key={service.number}
                className="relative p-10 rounded-2xl bg-[var(--bg)] border border-[color-mix(in_srgb,var(--secondary)_25%,transparent)] hover:-translate-y-1 hover:shadow-lg transition overflow-hidden"
              >
                <span className="absolute top-6 right-6 text-5xl font-bold text-[#6482b9]/30">
                  {service.number}
                </span>
                <h3 className="text-xl font-semibold text-[var(--text)]">
                  {service.title}
                </h3>
                <p className="mt-4 text-[var(--text)]/70">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Reviews />

      {/* FAQs */}
      <section className="py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[var(--text)]">
            Frequently Asked Questions
          </h2>

          <div className="mt-16 divide-y border-t border-[#e5e7eb]">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="py-6">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center text-left gap-4"
                >
                  <span className="font-semibold text-[var(--text)]">
                    {faq.question}
                  </span>
                  <span className="text-[var(--primary)] text-xl shrink-0">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={
                    openIndex === index
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-[var(--text)]/70 text-sm">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
