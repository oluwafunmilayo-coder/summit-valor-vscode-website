import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiLoader, FiMail } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { consultationOptions } from "../data/consultations";
import {
  createSubmissionMetadata,
  submitEnquiry,
} from "../utils/submitEnquiry";

const inquiryServices = [
  consultationOptions.standard.name,
  consultationOptions["in-depth"].name,
  "Investor & Lender Readiness Pack (Pitch Deck + Business Plan)",
  "Startup Foundation & Funding-Readiness Sprint",
  "90-Day Business Restructuring & Systems Implementation",
  "Ongoing Strategic Advisory Retainer",
  "Partnership or collaboration",
  "Other",
];

const faqs = [
  {
    question: "Who does Summit Valor work with?",
    answer:
      "We work with startup founders and growing businesses (SMEs) looking for clearer strategy, stronger operations, funding readiness, or practical implementation support.",
  },
  {
    question: "Do I need to be actively raising funding to work with you?",
    answer:
      "No. Funding readiness is one part of our work. We also help founders clarify strategy, document workflows, build operating systems, and prepare their businesses to scale.",
  },
  {
    question: "Which consultation should I choose?",
    answer:
      "The 60-Minute Strategy & Clarity Consultation (₦35,000) is for early-stage founders who need direction on a specific challenge. The 2-Hour Operations & Funding-Readiness Diagnostic (₦60,000) is a deeper review for businesses preparing to scale, hire, or pursue funding.",
  },
  {
    question: "Does sending the contact form book an appointment?",
    answer:
      "No. The contact form sends an inquiry only. To book, choose a consultation, submit its request form, and select an available time through the booking calendar. The request form does not collect payment.",
  },
  {
    question: "Can the diagnostic fee be credited toward another package?",
    answer:
      "Yes. The ₦60,000 diagnostic fee is credited in full toward any Step 2 package booked within 14 days.",
  },
  {
    question: "How soon will I hear back?",
    answer:
      "We typically respond to contact inquiries within 1–2 business days. For a consultation, use the direct booking links on this page to continue to the calendar.",
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const isSubmitting = useRef(false);
  const submissionMetadata = useRef(null);
  const [searchParams] = useSearchParams();
  const consultationOption = searchParams.get("consultation");
  const consultation = Object.prototype.hasOwnProperty.call(
    consultationOptions,
    consultationOption
  )
    ? consultationOptions[consultationOption].name
    : "";

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting.current) {
      return;
    }
    isSubmitting.current = true;
    setLoading(true);
    setError("");
    const form = event.currentTarget;

    try {
      const submission = createSubmissionMetadata(form);
      if (
        !submissionMetadata.current ||
        submissionMetadata.current.fingerprint !== submission.fingerprint
      ) {
        submissionMetadata.current = submission;
      }
      await submitEnquiry(form, "contact", submissionMetadata.current);
      setSuccess(true);
      form.reset();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't send your message. Please try again."
      );
    } finally {
      isSubmitting.current = false;
      setLoading(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#5B21B6] focus:ring-2 focus:ring-[#5B21B6]/15";

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#24074C] pb-16 pt-36 text-white sm:pb-20 sm:pt-40">
          <div className="absolute -right-36 -top-20 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[150px]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-purple-300">
                CONTACT SUMMIT VALOR
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Let&apos;s find the right next step for your business.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-purple-100">
                Tell us what you&apos;re building and where you need support.
                Summit Valor works with startup founders and growing businesses
                on strategy, systems, funding readiness, and implementation.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/consultation-request/in-depth"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F0E8FC] px-6 py-3 text-center font-semibold text-[#24074C] transition hover:bg-white"
                >
                  Book a Diagnostic <FiArrowRight aria-hidden="true" />
                </Link>
                <a
                  href="#contact-form"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/35 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                >
                  Send an Inquiry
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                GET IN TOUCH
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Share a few details about your business.
              </h2>
              <p className="mt-4 leading-7 text-purple-100">
                We&apos;ll review your goals and message, then follow up with a
                relevant next step. For a scheduled consultation, choose a
                session directly.
              </p>
              <a
                href="mailto:hello@summitvalor.com.ng"
                className="mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-white underline decoration-purple-300 underline-offset-4"
              >
                <FiMail aria-hidden="true" />
                hello@summitvalor.com.ng
              </a>
            </aside>
          </div>
        </section>

        <section id="contact-form" className="bg-[#F7F7F7] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
            <aside className="self-start lg:sticky lg:top-28">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                BEFORE YOU REACH OUT
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                A little context helps us guide you well.
              </h2>
              <p className="mt-5 leading-7 text-gray-600">
                You don&apos;t need to have everything figured out. It helps to
                tell us:
              </p>
              <ul className="mt-5 space-y-4">
                {[
                  "What your business does and its current stage",
                  "The strategy, operations, or funding-readiness challenge you're facing",
                  "The outcome you want to achieve next",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <FiCheck
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[#5B21B6]"
                    />
                    <span className="leading-6">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl border border-purple-100 bg-white p-5">
                <h3 className="font-semibold text-gray-900">
                  Need a scheduled session?
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Sending this inquiry does not reserve an appointment. Book a
                  consultation directly to choose an available time.
                </p>
                <Link
                  to="/consultation-request/standard"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
                >
                  Book a Strategy &amp; Clarity Consultation
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9"
            >
              {success ? (
                <div
                  role="status"
                  className="rounded-2xl border border-purple-100 bg-[#F7F7F7] p-7 sm:p-10"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                    <FiCheck size={24} aria-hidden="true" />
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Enquiry received
                  </h2>
                  <p className="mt-4 leading-7 text-gray-600">
                    Thank you for contacting Summit Valor Enterprises. Your
                    enquiry has been successfully received. Our team will
                    review it and get back to you shortly with a relevant next
                    step. This is not a confirmed appointment or project
                    engagement.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      to="/services"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#24074C] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                    >
                      Explore Consulting Services
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                    SEND AN INQUIRY
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                    How can we help?
                  </h2>
                  <p className="mt-3 leading-7 text-gray-600">
                    Share your business context and what you&apos;re looking to
                    change or build.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <input
                      type="text"
                      name="botcheck"
                      autoComplete="off"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="absolute -left-[10000px] h-px w-px overflow-hidden"
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Full name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          autoComplete="name"
                          required
                          maxLength={120}
                          className={inputClassName}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Business name
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          name="company"
                          autoComplete="organization"
                          maxLength={160}
                          className={inputClassName}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Phone number{" "}
                          <span className="font-normal">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          autoComplete="tel"
                          maxLength={40}
                          className={inputClassName}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Email address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          required
                          maxLength={254}
                          className={inputClassName}
                          placeholder="you@company.com"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-website"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Website <span className="font-normal">(optional)</span>
                        </label>
                        <input
                          id="contact-website"
                          type="url"
                          name="website"
                          autoComplete="url"
                          maxLength={2048}
                          className={inputClassName}
                          placeholder="https://"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        What would you like help with? *
                      </label>
                      {consultation && (
                        <p className="mb-3 rounded-lg border border-purple-100 bg-purple-50 px-4 py-3 text-sm text-purple-900">
                          You selected <strong>{consultation}</strong>. To
                          schedule this consultation, use the direct booking
                          links after sending your inquiry.
                        </p>
                      )}
                      <select
                        id="contact-service"
                        name="service"
                        required
                        defaultValue={consultation}
                        className={inputClassName}
                      >
                        <option value="" disabled>
                          Select a service or topic
                        </option>
                        {inquiryServices.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        Tell us about your business and priorities *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        maxLength={3000}
                        className={inputClassName}
                        placeholder="What are you building, what is the main challenge, and what would progress look like?"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-referral"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        How did you hear about Summit Valor?
                      </label>
                      <select
                        id="contact-referral"
                        name="referral"
                        defaultValue=""
                        className={inputClassName}
                      >
                        <option value="">Select one (optional)</option>
                        <option>Google Search</option>
                        <option>LinkedIn</option>
                        <option>Instagram</option>
                        <option>The Founder Room</option>
                        <option>Referral</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                      <input
                        type="checkbox"
                        name="privacy_consent"
                        value="Agreed"
                        required
                        className="mt-1 h-4 w-4 shrink-0 accent-[#5B21B6]"
                      />
                      <span>
                        I agree to the{" "}
                        <Link
                          to="/privacy-policy"
                          className="font-semibold text-[#5B21B6] underline"
                        >
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link
                          to="/terms-and-conditions"
                          className="font-semibold text-[#5B21B6] underline"
                        >
                          Terms and Conditions
                        </Link>
                        .
                      </span>
                    </label>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      aria-live="polite"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 font-semibold text-white transition hover:bg-[#4C1D95] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {loading && (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 0.9,
                            ease: "linear",
                            repeat: Infinity,
                          }}
                          aria-hidden="true"
                        >
                          <FiLoader />
                        </motion.span>
                      )}
                      {loading ? "Sending message..." : "Send Message"}
                    </button>
                    <p className="text-sm text-gray-500">
                      We typically respond within 1–2 business days.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                WHAT HAPPENS NEXT
              </p>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                A clear process, from first message.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "We review your inquiry",
                  description:
                    "We look at your business stage, goals, and the support you are seeking.",
                },
                {
                  number: "02",
                  title: "We follow up",
                  description:
                    "We typically respond within 1–2 business days with a relevant next step.",
                },
                {
                  number: "03",
                  title: "You choose how to proceed",
                  description:
                    "For consulting, book a session directly and select an available appointment time.",
                },
              ].map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-gray-200 bg-[#F7F7F7] p-6 sm:p-7"
                >
                  <span className="text-sm font-bold tracking-widest text-[#5B21B6]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F7F7F7] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-6 sm:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                FREQUENTLY ASKED QUESTIONS
              </p>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                Before you get in touch
              </h2>
            </div>
            <div className="mt-9 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm sm:px-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B21B6] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-[#5B21B6] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-3xl leading-7 text-gray-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#24074C] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
              PREFER TO BOOK DIRECTLY?
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Choose the conversation that fits your stage.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-purple-100">
              Select a consultation to share your details and choose an
              available time in the booking flow.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/consultation-request/standard"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#5B21B6] transition hover:bg-purple-50"
              >
                60-Minute Strategy Consultation
                <FiArrowRight aria-hidden="true" />
              </Link>
              <Link
                to="/consultation-request/in-depth"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F0E8FC] px-6 py-3 font-semibold text-[#24074C] transition hover:bg-white"
              >
                2-Hour Operations Diagnostic
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
