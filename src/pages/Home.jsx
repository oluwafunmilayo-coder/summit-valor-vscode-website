import {
  FiArrowRight,
  FiCheck,
  FiCompass,
  FiLayers,
  FiStar,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ReviewCard from "../components/ReviewCard";
import { googleReviewsUrl, reviews } from "../data/reviews";

const problems = [
  {
    number: "01",
    title: "Strategy gets lost in the firefighting.",
    description:
      "Without clear priorities, the urgent keeps winning—and founders stay trapped in day-to-day decisions.",
  },
  {
    number: "02",
    title: "The business lives in your head.",
    description:
      "Undocumented workflows and fragile handoffs make consistent delivery hard to repeat or delegate.",
  },
  {
    number: "03",
    title: "Growth is ahead of readiness.",
    description:
      "Missing business plans, pitch decks, governance, and operating systems make it harder to meet what investors or lenders look for.",
  },
];

const pillars = [
  {
    icon: FiCompass,
    title: "Strategic Clarity & Business Advisory",
    description:
      "Set a clear direction, sharpen priorities, and make confident decisions about what comes next.",
  },
  {
    icon: FiLayers,
    title: "Operations, Systems & Structure",
    description:
      "Document workflows, define ownership, and build practical systems your team can use.",
  },
  {
    icon: FiTrendingUp,
    title: "Funding Readiness (Pitch Decks, Business Plans & Governance)",
    description:
      "Prepare investor-grade pitch decks, business plans, governance, and readiness materials grounded in your actual operations.",
  },
  {
    icon: FiUsers,
    title: "Implementation & Valor Talent",
    description:
      "Put plans into practice and add vetted operational talent when the work is ready to scale.",
  },
];

export default function Home() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main>
        <section className="bg-[#211735] pt-20 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-12 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
                The record label for startups &amp; growing businesses
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Strategic Clarity, Scalable Systems, and Funding Readiness for
                Startups &amp; Growing Businesses.
              </h1>
              <p className="mt-6 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Summit Valor is a business consulting firm that helps founders
                replace operational chaos with documented structure, repeatable
                workflows, and investor-ready documentation—backed by vetted talent
                when you&apos;re ready to scale.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/consultation-request/standard"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#7651C9] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#5B21B6] sm:w-auto"
                >
                  Book a Strategy &amp; Operations Consultation{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/35 px-5 py-3 text-center font-semibold text-white transition hover:border-white hover:bg-white/10 sm:w-auto"
                >
                  Explore Consulting Services
                </Link>
              </div>
              <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3">
                <div className="flex gap-0.5 text-purple-200" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <FiStar key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-200">
                  <strong className="text-white">4.8★ on Google</strong> by
                  Founders &amp; Business Leaders
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/hero-image-home.jpg"
                alt="Business professionals reviewing strategy and operations together"
                width="1800"
                height="1200"
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="absolute -bottom-4 left-4 right-4 rounded-xl border border-purple-100 bg-white p-4 text-[#24212B] shadow-xl sm:left-auto sm:right-5 sm:w-72 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B21B6]">
                  Built for the next stage
                </p>
                <p className="mt-2 font-semibold leading-6">
                  Strategy. Structure. Readiness. Execution.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-10 sm:py-14">
          <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-3xl border border-purple-100 bg-[#F8F6FC] px-6 py-7 sm:px-8 sm:py-9 lg:grid-cols-[1fr_auto] lg:px-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Summit Valor VentureLab · Cohort 01
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#24212B] sm:text-4xl">
                The Business Builder
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                A four-week implementation programme helping founders build a
                validated business foundation, structured operations, and a
                clear plan for funding and growth.
              </p>
              <p className="mt-3 font-semibold text-[#24212B]">
                January 31 – February 28, 2027 · Early bird ₦75,000 · Regular
                ₦100,000
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/venturelab"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                >
                  Explore VentureLab <FiArrowRight aria-hidden="true" />
                </Link>
                <a
                  href="https://nestuge.com/watihq9cu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-purple-200 bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-100"
                >
                  Reserve an Early-Bird Spot
                  <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <Link
              to="/venturelab"
              aria-label="View the VentureLab Business Builder Cohort 01 programme"
              className="mx-auto block w-full max-w-[180px] overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl lg:mx-0"
            >
              <img
                src="/venturelab-business-builder-cohort-01.png"
                alt="VentureLab Cohort 01 poster for The Business Builder"
                width="640"
                height="800"
                loading="lazy"
                className="h-auto w-full"
              />
            </Link>
          </div>
        </section>

        <section className="bg-[#F8F6FC] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                The cost of unclear operations
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Great Ideas Stall Without Structure and Readiness.
              </h2>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {problems.map(({ number, title, description }) => (
                <article
                  key={number}
                  className="rounded-xl border border-purple-100 bg-white p-6 sm:p-7"
                >
                  <p className="text-sm font-semibold tracking-[0.16em] text-[#5B21B6]">
                    {number}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold leading-snug">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                  What we do
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  The foundations behind confident growth.
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
              >
                Explore our services <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-xl border border-purple-100 p-6 transition hover:border-purple-300 hover:shadow-md"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6 text-[#5B21B6]"
                  />
                  <h3 className="mt-4 text-lg font-semibold leading-snug">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#211735] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                Tailored consulting for your stage
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Start where you are. Build what comes next.
              </h2>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              <article className="flex h-full flex-col rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-purple-200">
                  Early-stage startups
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Get clarity on your next move.
                </h3>
                <p className="mt-3 flex-1 leading-7 text-slate-300">
                  Work through your idea, business model, priorities, and
                  immediate questions with an experienced guide.
                </p>
                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="text-sm text-slate-300">Start here</p>
                  <p className="mt-1 font-semibold">
                    60-Minute Strategy &amp; Clarity Consultation · ₦35,000
                  </p>
                </div>
                <Link
                  to="/consultation-request/standard"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50 sm:w-auto"
                >
                  Book a Clarity Consultation{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
              <article className="flex h-full flex-col rounded-xl border border-purple-200 bg-white p-6 text-[#24212B] sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#5B21B6]">
                  Growing businesses / SMEs
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Diagnose what is holding growth back.
                </h3>
                <p className="mt-3 flex-1 leading-7 text-slate-600">
                  Get an in-depth review of operations and funding readiness,
                  with a written scorecard and prioritized recommendations.
                </p>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-sm text-slate-500">Start here</p>
                  <p className="mt-1 font-semibold">
                    2-Hour Operations &amp; Funding-Readiness Diagnostic ·
                    ₦60,000
                  </p>
                </div>
                <Link
                  to="/consultation-request/in-depth"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95] sm:w-auto"
                >
                  Book an In-Depth Diagnostic{" "}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                  Client reviews
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Trusted by founders building what&apos;s next.
                </h2>
                <p className="mt-3 leading-7 text-slate-600">
                  Rated 4.8★ on Google. Read the original feedback from
                  founders and business leaders.
                </p>
              </div>
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
              >
                View Google Reviews <FiArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-purple-50 py-12 sm:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                The Founder Room
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
                Better decisions happen when founders don&apos;t build alone.
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                Join monthly founder roundtables, meet a curated peer network,
                and explore grants and funding opportunities for your next
                move.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/founder-room"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                Join The Founder Room <FiArrowRight aria-hidden="true" />
              </Link>
              <Link
                to="/opportunityboard"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-purple-200 bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-100"
              >
                Browse Opportunities
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#F8F6FC] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                The Summit Valor approach
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                No complexity for its own sake. Just better ways to move.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Clarity before complexity",
                "Structure that scales",
                "Built for readiness",
                "Execution over theory",
              ].map((principle) => (
                <li
                  key={principle}
                  className="flex items-center gap-3 rounded-lg border border-purple-100 bg-white p-4 font-medium"
                >
                  <FiCheck className="shrink-0 text-[#5B21B6]" />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#211735] py-14 text-white sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                Take the next step
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Ready to build a more fundable, scalable business?
              </h2>
            </div>
            <Link
              to="/consultation-request/in-depth"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#7651C9] px-6 py-3 font-semibold text-white transition hover:bg-[#5B21B6] sm:w-auto"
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
