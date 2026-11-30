import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { consultationOptions } from "../data/consultations";
import { createEmailDraftHref } from "../utils/createEmailDraftHref";

const bookingUrl = "https://cal.com/summitvalor/operations-discovery-call";

export default function Contact() {
  const [success, setSuccess] = useState(false);
  const [emailDraft, setEmailDraft] = useState("");
  const [searchParams] = useSearchParams();
  const consultationOption = searchParams.get("consultation");
  const consultation = Object.prototype.hasOwnProperty.call(
    consultationOptions,
    consultationOption
  )
    ? consultationOptions[consultationOption].name
    : "";

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget).entries());
    const mailto = createEmailDraftHref(
      "New contact inquiry",
      fields
    );
    setEmailDraft(mailto);
    setSuccess(true);
    window.location.href = mailto;
  };

  return (
    <>
      <Navbar />
      <section className="bg-[#FAF8F5] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-semibold uppercase tracking-[0.3em] text-purple-700">
              Contact Us
            </p>
            <h1 className="mt-5 text-4xl font-bold text-gray-900 sm:text-5xl">
              Let&apos;s Build a Stronger Business Together
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Whether you&apos;re developing a business idea, strengthening
              your strategy, or improving your systems and operations, we&apos;d
              love to discuss how Summit Valor can support your next steps.
            </p>
          </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl bg-white p-8 shadow-xl sm:p-12"
        >
          {success ? (
            <div className="mx-auto max-w-2xl text-center">
              <div className="rounded-3xl border border-purple-100 bg-[#FAF8F5] p-8 sm:p-12">
                <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <FiMail size={26} aria-hidden="true" />
                </span>
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                  Email draft ready
                </h2>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Your email app should open with your message filled in.
                  Review it and press Send. This website does not send the
                  message automatically.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <a
                    href={emailDraft}
                    className="inline-flex items-center justify-center rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
                  >
                    Open Email Draft
                  </a>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl border border-purple-700 px-8 py-4 font-semibold text-purple-700 transition hover:bg-purple-50"
                  >
                    Book Your Strategy Call
                  </a>
                  <a
                    href="/"
                    className="inline-flex items-center justify-center rounded-xl border border-purple-700 px-8 py-4 font-semibold text-purple-700 transition hover:bg-purple-50"
                  >
                    Return to Home
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={120}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    maxLength={160}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Website (Optional)
                  </label>
                  <input
                    type="url"
                    name="website"
                    maxLength={2048}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block font-medium text-gray-700"
                >
                  How can we help you? *
                </label>
                {consultation && (
                  <p className="mb-3 rounded-lg border border-purple-100 bg-purple-50 px-4 py-3 text-sm text-purple-900">
                    You selected <strong>{consultation}</strong>. Complete this
                    inquiry to continue to the existing booking page.
                  </p>
                )}
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue={consultation || ""}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                >
                  <option value="">Select the service you need</option>
                  <option value="Standard Business Consultation">
                    Standard Business Consultation
                  </option>
                  <option value="In-Depth Strategy Consultation">
                    In-Depth Strategy Consultation
                  </option>
                  <option value="Business Idea Assessment">
                    Business Idea Assessment
                  </option>
                  <option value="Business Research and Analysis">
                    Business Research and Analysis
                  </option>
                  <option value="Business Planning and Strategy">
                    Business Planning and Strategy
                  </option>
                  <option value="Business Proposals and Pitch Decks">
                    Business Proposals and Pitch Decks
                  </option>
                  <option value="Business Operations Consulting">
                    Business Operations Consulting
                  </option>
                  <option value="Systems and Process Design">
                    Systems and Process Design
                  </option>
                  <option value="Business Development">
                    Business Development
                  </option>
                  <option value="Summit Operations Blueprint">
                    Summit Operations Blueprint
                  </option>
                  <option value="Ongoing Consulting and Implementation">
                    Ongoing Consulting and Implementation
                  </option>
                  <option value="Staffing and Talent Support">
                    Staffing and Talent Support
                  </option>
                  <option value="Entrepreneurship Training">
                    Entrepreneurship Training
                  </option>
                  <option value="Partnership and Collaboration">
                    Partnership and Collaboration
                  </option>
                  <option value="I'm Not Sure Yet">I'm Not Sure Yet</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Tell us about your business or project *
                </label>
                <textarea
                  name="message"
                  rows="6"
                  required
                  maxLength={3000}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                  placeholder="Tell us about your business, your current challenges, and how we can help."
                ></textarea>
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  How did you hear about Summit Valor?
                </label>
                <select
                  name="referral"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-700"
                >
                  <option value="">Select one</option>
                  <option>Google Search</option>
                  <option>LinkedIn</option>
                  <option>Founder Community</option>
                  <option>Referral</option>
                  <option>Social Media</option>
                  <option>Other</option>
                </select>
              </div>

              <p className="rounded-lg border border-purple-100 bg-purple-50 px-4 py-3 text-sm text-purple-950">
                Submitting opens your email app with these details. Review the
                message and press Send there.
              </p>

              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm text-purple-900"
                >
                  <p>
                    If your email app did not open, use the button below to
                    open the prepared draft.
                  </p>
                  <a
                    href={emailDraft}
                    className="mt-2 inline-flex font-semibold underline"
                  >
                    Open email draft
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white transition hover:bg-purple-800"
              >
                Open Email App
              </button>
              <p className="text-center text-sm text-gray-500">
                We typically respond within 1–2 business days after receiving
                your email.
              </p>
            </form>
          )}
        </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}