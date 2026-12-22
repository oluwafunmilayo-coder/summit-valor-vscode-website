import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCalendar, FiMapPin, FiUsers } from "react-icons/fi";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const founderCommunityUrl = "https://t.me/+mXTyUmzyOrQ2ZjY0";
const allSectors = ["food", "technology", "general"];

const sectorOptions = [
  { value: "all", label: "All industries and sectors" },
  { value: "food", label: "Food, agribusiness and manufacturing" },
  { value: "technology", label: "Technology" },
  { value: "general", label: "Other / general business" },
];

const opportunities = [
  {
    title: "Tony Elumelu Foundation Entrepreneurship Programme 2027",
    sectors: allSectors,
    category: "Entrepreneurship grant & training",
    location: "Africa-wide",
    deadline:
      "TEF lists an annual application period of 1 January–1 March; confirm the 2027 call on TEFConnect.",
    status: "Expected annual window — verify 2027 call",
    statusType: "upcoming",
    description:
      "An annual programme supporting African entrepreneurs with training, mentorship and non-returnable seed capital for selected participants.",
    eligibility:
      "African citizens aged 18 or older, living in Africa, with a business idea or a business no more than five years old. Applicants must not have benefited from a previous TEF programme; confirm all current criteria in the call.",
    benefit:
      "Selected entrepreneurs may receive US$5,000 non-returnable seed capital, alongside training and mentorship. Funding is competitive and not guaranteed.",
    url: "https://tefconnect.com/",
    cta: "Check TEFConnect",
    sourceUrl:
      "https://www.tonyelumelufoundation.org/tef-entrepreneurship-programme",
    sourceLabel: "Eligibility & annual dates (TEF)",
    secondarySourceUrl: "https://www.tonyelumelufoundation.org/",
    secondarySourceLabel: "Seed-capital information (TEF)",
  },
  {
    title: "SMEDAN × Zoho Digital Business Credits",
    sectors: allSectors,
    category: "Digital business support",
    location: "Nigeria · MSMEs",
    deadline: "Ongoing onboarding; confirm current availability with SMEDAN.",
    status: "Ongoing — availability may change",
    statusType: "available",
    description:
      "A digital-support offer that helps eligible Nigerian MSMEs access Zoho business software credits. This is software support, not a cash grant.",
    eligibility:
      "Nigerian MSMEs with a valid 16-digit SMEDAN ID. Review the current onboarding steps and programme terms on SMEDAN's official page.",
    benefit:
      "Potential credits for business software, subject to eligibility and availability. Confirm included products and credit terms before applying.",
    url: "https://smedan.gov.ng/zoho/",
    cta: "Check SMEDAN eligibility",
    sourceUrl: "https://smedan.gov.ng/zoho/",
    sourceLabel: "SMEDAN programme page",
  },
  {
    title: "Bank of Industry · MyBOI Financing Portal",
    sectors: allSectors,
    category: "Business financing",
    location: "Nigeria",
    deadline: "Facility-specific; no single programme deadline is listed on the portal.",
    status: "Portal available — check facility terms",
    statusType: "available",
    description:
      "BOI's official portal lets businesses apply for financing, submit supporting documents and track applications through the assessment process.",
    eligibility:
      "Requirements, business stages, financing amounts and repayment terms vary by facility. Complete onboarding and check the relevant product requirements before applying.",
    benefit:
      "Access to potential BOI financing. This is repayable financing, not a grant; approval and terms depend on BOI assessment.",
    url: "https://onlineportal.boi.ng/",
    cta: "Explore BOI financing",
    sourceUrl: "https://onlineportal.boi.ng/",
    sourceLabel: "MyBOI official portal",
  },
  {
    title: "Africa Tech Summit Nairobi 2027",
    sectors: ["technology"],
    category: "Technology event & ecosystem networking",
    location: "Nairobi, Kenya",
    deadline: "Event dates: 10–11 February 2027. Check the official site for passes.",
    status: "2027 dates announced",
    statusType: "event",
    description:
      "A gathering for Africa's technology ecosystem, including founders, investors, corporates and other operators. Early-bird passes are listed by the organisers.",
    eligibility:
      "Relevant to technology founders, startups, investors and ecosystem professionals. Confirm pass options, costs and travel requirements.",
    benefit:
      "Industry learning and networking; this is an event, not a grant or confirmed funding award.",
    url: "https://www.africatechsummit.com/nairobi/",
    cta: "View summit details",
    sourceUrl: "https://www.africatechsummit.com/nairobi/",
    sourceLabel: "Official event page",
  },
  {
    title: "agrofood Nigeria 2027",
    sectors: ["food"],
    category: "Agriculture, food & beverage trade fair",
    location: "Lagos, Nigeria · 2027 edition; confirm dates with organisers.",
    deadline: "2027 dates and exhibitor costs not confirmed on the event information reviewed.",
    status: "2027 edition — details to be confirmed",
    statusType: "event",
    description:
      "A trade fair for agriculture, food and beverage technology, ingredients, processing, packaging and hospitality businesses.",
    eligibility:
      "Relevant to food producers and processors, agribusinesses, ingredient and packaging suppliers, and related service providers.",
    benefit:
      "Potential commercial and supplier networking. This is a trade event, not a grant; confirm dates, stand availability and costs before making plans.",
    url: "https://www.agrofood-nigeria.com/",
    cta: "Check 2027 event updates",
    sourceUrl: "https://www.agrofood-nigeria.com/",
    sourceLabel: "Official event site",
  },
];

function OpportunityCard({ item, index }) {
  const statusClass =
    item.statusType === "available"
      ? "bg-emerald-50 text-emerald-700"
      : item.statusType === "upcoming"
        ? "bg-amber-50 text-amber-800"
        : "bg-purple-50 text-purple-800";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
          {item.category}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
          {item.status}
        </span>
      </div>
      <h2 className="mt-5 text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
        {item.title}
      </h2>
      <p className="mt-4 flex-1 leading-7 text-gray-600">{item.description}</p>
      <div className="mt-6 space-y-4 border-t border-gray-100 pt-5 text-sm">
        <div className="flex items-start gap-3">
          <FiMapPin className="mt-1 shrink-0 text-purple-700" aria-hidden="true" />
          <p className="leading-6 text-gray-700">{item.location}</p>
        </div>
        <div className="flex items-start gap-3">
          <FiCalendar className="mt-1 shrink-0 text-purple-700" aria-hidden="true" />
          <p className="leading-6 text-gray-700">
            <strong>Deadline / date:</strong> {item.deadline}
          </p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Who can apply?</p>
          <p className="mt-1 leading-6 text-gray-600">{item.eligibility}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Benefit</p>
          <p className="mt-1 leading-6 text-gray-600">{item.benefit}</p>
        </div>
      </div>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-5 py-3 font-semibold text-white transition hover:bg-[#4C1D95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21B6]"
      >
        {item.cta}
        <FiArrowUpRight aria-hidden="true" />
      </a>
      <p className="mt-3 text-sm text-gray-600">
        Source:{" "}
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-purple-700 underline"
        >
          {item.sourceLabel}
        </a>
        {item.secondarySourceUrl && (
          <>
            {" · "}
            <a
              href={item.secondarySourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-purple-700 underline"
            >
              {item.secondarySourceLabel}
            </a>
          </>
        )}
      </p>
    </motion.article>
  );
}

export default function Opportunities() {
  const [selectedSector, setSelectedSector] = useState("all");
  const selectedSectorLabel =
    sectorOptions.find((option) => option.value === selectedSector)?.label ??
    "All industries and sectors";
  const filteredOpportunities =
    selectedSector === "all"
      ? opportunities
      : opportunities.filter((item) => item.sectors.includes(selectedSector));

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#211735] pb-20 pt-36 text-white sm:pb-24 sm:pt-40">
          <div className="absolute -right-40 top-0 h-[460px] w-[460px] rounded-full bg-purple-600/20 blur-[160px]" />
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">
              SUMMIT VALOR OPPORTUNITIES BOARD
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Find your next opportunity. Take your next step.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-purple-100 sm:text-xl">
              A curated list of verified funding, business support and founder
              opportunities for Nigerian and African entrepreneurs. Check the
              official source for current eligibility, deadlines, costs and
              availability before applying.
            </p>
            <p className="mt-5 text-sm text-purple-200">
              Researched and refreshed 22 December 2026. Expired 2026 calls have
              been removed. Dates and programme availability can change; confirm
              details directly with each organiser.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/founder-room"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-800 transition hover:bg-purple-50"
              >
                Explore The Founder Room <FiUsers aria-hidden="true" />
              </Link>
              <a
                href="#opportunities-list"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Browse opportunities <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="opportunities-list" className="bg-[#faf8f5] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                  Founder funding &amp; support
                </p>
                <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                  Opportunities to explore
                </h2>
              </div>
              <p className="max-w-xl leading-7 text-gray-600">
                Funding is not guaranteed. Some listings are repayable financing
                or business events rather than grants; read each item carefully.
              </p>
            </div>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full max-w-md">
                <label
                  htmlFor="opportunity-sector"
                  className="mb-2 block font-semibold text-gray-900"
                >
                  Choose an industry or sector
                </label>
                <select
                  id="opportunity-sector"
                  value={selectedSector}
                  onChange={(event) => setSelectedSector(event.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                >
                  {sectorOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm font-medium text-gray-600" aria-live="polite">
                Showing {filteredOpportunities.length}{" "}
                {filteredOpportunities.length === 1
                  ? "opportunity"
                  : "opportunities"}{" "}
                for {selectedSectorLabel}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {filteredOpportunities.map((item, index) => (
                <OpportunityCard key={item.title} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="rounded-2xl bg-[#211735] p-6 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                  Funding-readiness support
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
                  Applying for a grant, accelerator, or investment round?
                </h2>
                <p className="mt-4 leading-7 text-purple-100">
                  Strengthen your application with a 2-Hour Funding-Readiness
                  Diagnostic or our Investor &amp; Lender Readiness Pack (Pitch
                  Deck + Business Plan).
                </p>
              </div>
              <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row lg:mt-0 lg:w-auto lg:shrink-0 lg:flex-col">
                <Link
                  to="/consultation-request/in-depth"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50"
                >
                  Book a Funding-Readiness Diagnostic
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
                <Link
                  to="/consultation-request/in-depth"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                >
                  Discuss the Pitch Deck + Business Plan Pack
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#211735] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-200">
              <FiUsers size={28} aria-hidden="true" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-purple-300">
              The Founder Room
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Opportunities are easier to act on when you don&apos;t build alone.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-300">
              Join Summit Valor&apos;s curated founder community for monthly
              roundtables, peer connections, practical business resources, and
              updates on grants and funding opportunities.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/founder-room"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                Explore The Founder Room <FiArrowUpRight aria-hidden="true" />
              </Link>
              <a
                href={founderCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Join the Telegram group <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
