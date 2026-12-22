import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const principles = [
  {
    number: "01",
    title: "Clarity Before Complexity",
    description:
      "Understand what matters before adding another tool, process, or layer of work.",
  },
  {
    number: "02",
    title: "Structure That Scales",
    description:
      "Build repeatable ways of working that make ownership clear and growth manageable.",
  },
  {
    number: "03",
    title: "Built for Readiness",
    description:
      "Strengthen the operating foundations that help a business prepare for funding and its next stage.",
  },
  {
    number: "04",
    title: "Execution Over Theory",
    description:
      "Turn sound advice into practical priorities, documented workflows, and action.",
  },
];

export default function About() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main className="pt-20">
        <section className="bg-[#211735] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:px-12 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
                About Summit Valor
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Ambition deserves an operating system.
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-200">
                We bridge the gap between a founder&apos;s ambition and
                investor-ready operational execution—bringing strategy,
                structure, and practical implementation into one clear path
                forward.
              </p>
              <Link
                to="/consultation-request/in-depth"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#7651C9] px-6 py-3 font-semibold text-white transition hover:bg-[#5B21B6] sm:w-auto"
              >
                Book a Diagnostic <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            <img
              src="/about-story.jpg.jpg"
              alt="Summit Valor's approach to building clear, structured businesses"
              width="1200"
              height="800"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              loading="lazy"
            />
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Our story
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Build the business behind the big idea.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
              <p>
                Founders often know where they want to go. The harder part is
                building the structure to get there: clear priorities,
                repeatable operations, accountable teams, and the evidence
                partners and funders expect.
              </p>
              <p>
                Summit Valor exists to close that gap. We work with startups
                and growing businesses to turn ambition into a stronger
                operating foundation—from strategic direction and documented
                workflows to funding-readiness preparation and hands-on
                implementation.
              </p>
              <p>
                Our work starts with your stage and your real operating
                context. We make the next steps practical, help the right
                systems take root, and connect businesses with vetted talent
                when execution needs more hands.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F8F6FC] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                What guides us
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Principles for progress that lasts.
              </h2>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5">
              {principles.map(({ number, title, description }) => (
                <article
                  key={title}
                  className="rounded-xl border border-purple-100 bg-white p-6 sm:p-8"
                >
                  <p className="text-sm font-semibold tracking-[0.15em] text-[#5B21B6]">
                    {number}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-7 rounded-2xl bg-[#211735] px-6 py-8 text-white sm:px-9 sm:py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                The Founder Room &amp; ecosystem
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                A peer network for the work beyond the consulting room.
              </h2>
              <p className="mt-4 leading-7 text-purple-100">
                Summit Valor pairs one-to-one consulting with curated monthly
                founder roundtables, a practical peer network, and a board of
                grants and funding opportunities—so founders can learn,
                connect, and find relevant next steps.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
              <Link
                to="/founder-room"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50"
              >
                Explore The Founder Room
              </Link>
              <Link
                to="/opportunityboard"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Browse Opportunities
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#5B21B6]">
                <FiCheck aria-hidden="true" /> Your next step
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Find the structure your next stage needs.
              </h2>
            </div>
            <Link
              to="/consultation-request/in-depth"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 font-semibold text-white transition hover:bg-[#4C1D95] sm:w-auto"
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
