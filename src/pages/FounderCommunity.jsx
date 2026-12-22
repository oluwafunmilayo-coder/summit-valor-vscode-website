import {
  FiArrowRight,
  FiCalendar,
  FiMessageCircle,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const founderRoomUrl = "https://t.me/+mXTyUmzyOrQ2ZjY0";

const benefits = [
  {
    icon: FiUsers,
    title: "A curated peer network",
    description:
      "Connect with startup founders and SME leaders who understand the realities of building and running a business.",
  },
  {
    icon: FiCalendar,
    title: "Monthly founder roundtables",
    description:
      "Bring real operational questions to a live, practical conversation and learn from other founders' experience.",
  },
  {
    icon: FiMessageCircle,
    title: "Relevant opportunities",
    description:
      "Browse grants, accelerators, funding calls, and business opportunities with clear links to official sources.",
  },
];

export default function FounderCommunity() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main className="pt-20">
        <section className="bg-[#211735] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
              Summit Valor ecosystem
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              The Founder Room
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-purple-100 sm:text-xl">
              A curated community and live monthly roundtable where startup
              founders and SME leaders connect, unpack real operating
              challenges, and share practical insight—without having to build
              alone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={founderRoomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50 sm:w-auto"
              >
                Join The Founder Room <FiArrowRight aria-hidden="true" />
              </a>
              <Link
                to="/opportunityboard"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/35 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Browse Opportunities
              </Link>
            </div>
            <p className="mt-4 text-sm text-purple-200">
              Join through our Telegram invite to connect and hear about
              upcoming roundtables.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Inside the room
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                A practical space for the conversations growth requires.
              </h2>
              <p className="mt-4 leading-7 text-gray-600 sm:text-lg">
                The Founder Room brings peer connection and practical
                opportunities alongside Summit Valor&apos;s one-to-one
                consulting—not instead of it.
              </p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {benefits.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-purple-100 bg-white p-6 sm:p-8"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-7 w-7 text-[#5B21B6]"
                  />
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F8F6FC] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Take your next step
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Find opportunities that fit—and prepare to pursue them.
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                Explore vetted grants, accelerators, and funding calls on the
                Opportunities Board. When you&apos;re ready, Summit Valor can
                help strengthen your plan, pitch deck, and operational
                readiness.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
              <Link
                to="/opportunityboard"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                Explore Opportunities <FiArrowRight aria-hidden="true" />
              </Link>
              <Link
                to="/consultation-request/in-depth"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-purple-200 bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50"
              >
                Book a Funding-Readiness Diagnostic
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
