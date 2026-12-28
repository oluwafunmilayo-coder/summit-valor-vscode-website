import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Process from "../components/Process";
import Navbar from "../components/Navbar";

const clarityBooking = "/consultation-request/standard";
const diagnosticBooking = "/consultation-request/in-depth";

const stepTwoPackages = [
  {
    period: "2–3 WEEKS",
    title: "Investor & Lender Readiness Pack",
    subtitle: "Pitch Deck + Business Plan",
    forWho:
      "Startups and SMEs preparing for angel or VC investors, grants, accelerators, or bank and development financing.",
    deliverables: [
      "Investor-grade Pitch Deck",
      "Comprehensive Business Plan aligned with real operations",
      "Readiness Gap Checklist",
    ],
  },
  {
    period: "3–4 WEEKS",
    title: "Startup Foundation & Funding-Readiness Sprint",
    forWho:
      "Early-stage startups building internal structure and fundraising assets together.",
    deliverables: [
      "Strategic clarity and operational model",
      "Core SOPs and repeatable daily workflows",
      "Role definitions and team KPIs",
      "Pitch deck and business plan alignment",
    ],
  },
  {
    period: "90 DAYS",
    title: "Business Restructuring & Systems Implementation",
    forWho:
      "Growing SMEs experiencing founder overwhelm, team bottlenecks, or messy expansion.",
    deliverables: [
      "Full workflow redesign and custom SOP library",
      "Accountability charts and team KPIs",
      "Tool and CRM setup",
      "Bi-weekly rollout support",
    ],
  },
];

const clarityDeliverables = [
  "Strategic direction on a specific business or operational bottleneck",
  "Clear recommendations and a prioritized action summary",
];

const diagnosticDeliverables = [
  "Deep-dive operations and funding-readiness audit",
  "Written Operational & Readiness Scorecard",
  "Step-by-step roadmap with prioritized actions",
];

const consultingDepartments = [
  {
    name: "Strategy & Advisory",
    services: [
      "Business strategy and planning",
      "Business model development",
      "Feasibility studies and market research",
      "Business restructuring",
      "Strategic planning",
    ],
  },
  {
    name: "Operations & Management",
    services: [
      "Business operations consulting",
      "SOP and workflow development",
      "Organisational structuring",
      "Process improvement",
      "CRM and automation",
      "Management systems",
    ],
  },
  {
    name: "Growth & Business Development",
    services: [
      "Business development",
      "Market positioning",
      "Strategic partnerships",
      "Business expansion",
      "Investment readiness",
      "Business performance improvement",
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main className="pt-20">
        <section className="bg-[#24074C] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
              Strategy &amp; Management Consulting
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              From a clear next step to a business built to scale.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-purple-100">
              A practical value ladder for founders: start with clarity, build
              investor-grade structure and funding readiness, then strengthen
              execution with practical support and ongoing advisory.
            </p>
            <Link
              to={diagnosticBooking}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#5B21B6] transition hover:bg-purple-50 sm:w-auto"
            >
              Book a Diagnostic <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="bg-[#F7F7F7] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#24074C]">
                Our consulting departments
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Practical support across the business lifecycle.
              </h2>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {consultingDepartments.map(({ name, services }) => (
                <article
                  key={name}
                  className="rounded-2xl border border-purple-100 bg-white p-6 sm:p-7"
                >
                  <h3 className="text-xl font-semibold text-[#24074C]">
                    {name}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {services.map((service) => (
                      <li key={service} className="flex gap-3 leading-6 text-gray-700">
                        <FiCheck
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#24074C]"
                        />
                        {service}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Process />

        <section id="consultation-options" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Step 1 · Start with clarity
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Start with the conversation your business needs.
              </h2>
              <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                Choose focused strategic direction or a deeper operational
                review. Both options lead directly to the active consultation
                booking flow.
              </p>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              <article className="flex h-full flex-col rounded-2xl border border-purple-100 bg-white p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#5B21B6]">
                  Early-stage founders
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  60-Minute Strategy &amp; Clarity Consultation
                </h3>
                <p className="mt-5 text-3xl font-semibold text-[#24074C]">
                  ₦35,000
                </p>
                <p className="mt-5 font-semibold">For</p>
                <p className="mt-1 leading-7 text-gray-600">
                  Early-stage founders needing immediate strategic direction on
                  a specific business or operational bottleneck.
                </p>
                <p className="mt-5 font-semibold">You leave with</p>
                <ul className="mt-3 flex-1 space-y-3">
                  {clarityDeliverables.map((item) => (
                    <li key={item} className="flex gap-3 leading-6">
                      <FiCheck className="mt-1 shrink-0 text-[#5B21B6]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={clarityBooking}
                  className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                >
                  Book the 60-Minute Consultation{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>

              <article className="flex h-full flex-col rounded-2xl border border-purple-200 bg-purple-50 p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#5B21B6]">
                  Startups preparing to scale &amp; growing SMEs
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  2-Hour Operations &amp; Funding-Readiness Diagnostic
                </h3>
                <p className="mt-5 text-3xl font-semibold text-[#24074C]">
                  ₦60,000
                </p>
                <p className="mt-5 font-semibold">For</p>
                <p className="mt-1 leading-7 text-gray-600">
                  Growing businesses and startups preparing to scale, onboard
                  hires, or apply for funding.
                </p>
                <p className="mt-5 font-semibold">You leave with</p>
                <ul className="mt-3 flex-1 space-y-3">
                  {diagnosticDeliverables.map((item) => (
                    <li key={item} className="flex gap-3 leading-6">
                      <FiCheck className="mt-1 shrink-0 text-[#5B21B6]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-lg border border-purple-200 bg-white px-4 py-3 text-sm leading-6 text-[#3B2A55]">
                  100% of this fee is credited toward any Step 2 package booked
                  within 14 days.
                </p>
                <Link
                  to={diagnosticBooking}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                >
                  Book the 2-Hour Diagnostic{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#F0E8FC] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Step 2 · Build structure &amp; funding readiness
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Build the assets and systems that make growth credible.
              </h2>
              <p className="mt-4 leading-7 text-gray-600 sm:text-lg">
                Each engagement is scoped to your goals. Deliverables, timeline,
                and fees are confirmed before work begins.
              </p>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {stepTwoPackages.map(
                ({ period, title, subtitle, forWho, deliverables }) => (
                  <article
                    key={title}
                    className="flex h-full flex-col rounded-2xl border border-purple-100 bg-white p-6 sm:p-7"
                  >
                    <p className="text-sm font-semibold tracking-[0.14em] text-[#5B21B6]">
                      {period}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug">
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="mt-1 font-medium text-[#5B21B6]">
                        {subtitle}
                      </p>
                    )}
                    <p className="mt-5 font-semibold">For</p>
                    <p className="mt-1 flex-1 leading-7 text-gray-600">
                      {forWho}
                    </p>
                    <p className="mt-5 font-semibold">Deliverables</p>
                    <ul className="mt-3 space-y-3">
                      {deliverables.map((item) => (
                        <li key={item} className="flex gap-3 leading-6">
                          <FiCheck className="mt-1 shrink-0 text-[#5B21B6]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={diagnosticBooking}
                      className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
                    >
                      Discuss this package <FiArrowRight aria-hidden="true" />
                    </Link>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Step 3 · Scale execution
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Keep the work moving with the right people and support.
              </h2>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              <article className="rounded-2xl border border-purple-100 p-6 sm:p-8">
                <h3 className="text-2xl font-semibold">
                  Growth &amp; Business Development
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  Improve market positioning, develop strategic partnerships,
                  and plan for sustainable business expansion.
                </p>
                <Link
                  to={diagnosticBooking}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
                >
                  Discuss your growth goals <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
              <article className="rounded-2xl border border-purple-100 p-6 sm:p-8">
                <h3 className="text-2xl font-semibold">
                  Ongoing Strategic Advisory Retainer
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  Monthly strategy, performance reviews, fundraising and growth
                  advisory, and operational troubleshooting as your business
                  evolves.
                </p>
                <Link
                  to={diagnosticBooking}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
                >
                  Explore advisory support{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#24074C] py-14 text-white sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                Not sure where to start?
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Start with a diagnostic. Leave with direction.
              </h2>
            </div>
            <Link
              to={diagnosticBooking}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F0E8FC] px-6 py-3 font-semibold text-[#24074C] transition hover:bg-white sm:w-auto"
            >
              Book a Diagnostic <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
