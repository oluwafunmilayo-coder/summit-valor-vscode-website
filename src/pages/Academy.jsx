import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiBookOpen,
  FiUsers,
  FiYoutube,
} from "react-icons/fi";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const businessBuilderUrl = "https://nestuge.com/watihq9cu";
const youtubeUrl = "https://youtube.com/@summitvalor";

const principles = [
  "Start with real business challenges",
  "Use practical, relevant learning",
  "Build systems before adding complexity",
  "Apply ideas and learn from results",
  "Improve continuously as the business grows",
];

export default function Academy() {
  return (
    <>
      <Navbar />
      <main>
        <section
          className="relative overflow-hidden bg-[#14071f] bg-cover bg-[position:center_30%] bg-no-repeat pt-40 text-white md:pt-44 lg:bg-[length:100%_auto]"
          style={{ backgroundImage: "url('/hero-image.jpg')" }}
        >
          <div className="absolute inset-0 bg-[#14071f]/85" />
          <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-6 pb-20 lg:min-h-[760px] lg:grid-cols-[1.25fr_0.75fr] lg:gap-8 lg:pb-28">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-4xl"
            >
              <p className="font-semibold uppercase tracking-[0.35em] text-purple-300">
                SUMMIT VALOR VENTURELAB
              </p>
              <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
                Practical learning for startups and growing businesses.
              </h1>
              <p className="mt-8 max-w-3xl text-xl leading-9 text-purple-100">
                Summit Valor VentureLab helps founders turn ambition into
                strategic clarity, practical skills, and stronger operating
                systems through guided programmes and online learning.
              </p>
              <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                <a
                  href={businessBuilderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-purple-700 transition hover:-translate-y-1 hover:bg-gray-100 hover:shadow-xl"
                >
                  Reserve Your Place in The Business Builder
                  <FiArrowRight />
                </a>
                <a
                  href="#learning-options"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-8 py-4 font-semibold transition hover:bg-white hover:text-purple-700"
                >
                  Explore Learning Options
                  <FiArrowRight />
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mx-auto w-full max-w-[360px] lg:max-w-[400px]"
            >
              <a
                href={businessBuilderUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View The Business Builder registration on Nestuge"
                className="block overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl transition hover:-translate-y-1 hover:shadow-purple-950/40"
              >
                <img
                  src="/venturelab-business-builder-cohort-01.png"
                  alt="Venture Lab Cohort 01: The Business Builder. A four-week programme from January 31 to February 28, 2027, with early-bird fee ₦75,000 and regular fee ₦100,000."
                  width="640"
                  height="800"
                  className="h-auto w-full"
                />
              </a>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#faf8f5] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div>
                <p className="font-semibold uppercase tracking-[0.25em] text-purple-700">
                  ENROLLMENT OPEN · COHORT STARTS JANUARY 31, 2027
                </p>
                <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                  The Business Builder: A 4-Week Implementation Programme
                </h2>
                <p className="mt-4 leading-7 text-gray-600">
                  Move beyond scattered daily operations. Work alongside Summit
                  Valor consultants to build a validated business foundation,
                  repeatable systems, and a clear plan for funding and growth.
                </p>
                <ul className="mt-8 space-y-5">
                  {[
                    [
                      "Validated Business Foundation",
                      "Sharpened positioning, clear value proposition, and refined business model.",
                    ],
                    [
                      "Marketing & Sales Engine",
                      "Practical positioning and customer acquisition strategy you can execute immediately.",
                    ],
                    [
                      "Structured Operations & Systems",
                      "Core workflows, SOPs, and operational structure so your business runs cleanly.",
                    ],
                    [
                      "Finance, Funding & Growth Plan",
                      "Financial clarity and an actionable roadmap built for funding readiness and scale.",
                    ],
                  ].map(([title, description]) => (
                    <li key={title} className="border-l-2 border-purple-600 pl-5">
                      <h3 className="font-semibold text-gray-900">{title}</h3>
                      <p className="mt-1 leading-7 text-gray-600">
                        {description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="rounded-3xl border border-purple-100 bg-white p-7 shadow-sm sm:p-9">
                <h3 className="text-2xl font-bold text-gray-900">
                  Programme Details &amp; Investment
                </h3>
                <dl className="mt-6 space-y-5 text-gray-700">
                  <div>
                    <dt className="font-semibold text-gray-900">Dates</dt>
                    <dd className="mt-1">January 31 – February 28, 2027</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">Format</dt>
                    <dd className="mt-1">
                      4-Week Guided VentureLab Programme (live sessions,
                      practical frameworks &amp; implementation)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">
                      Early-Bird Fee
                    </dt>
                    <dd className="mt-1 text-2xl font-bold text-purple-800">
                      ₦75,000 <span className="text-sm font-medium">Limited slots</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">
                      Regular Fee
                    </dt>
                    <dd className="mt-1">₦100,000</dd>
                  </div>
                </dl>
                <a
                  href={businessBuilderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#5B21B6] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                >
                  Reserve Your Early-Bird Spot on Nestuge
                  <FiArrowRight aria-hidden="true" />
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-7 rounded-[2rem] border border-purple-100 bg-[#f4efff] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                  VENTURELAB · 2027 CALENDAR
                </p>
                <h2 className="mt-4 font-serif text-3xl font-medium text-[#241B35] sm:text-4xl">
                  Your next opportunity to learn and connect.
                </h2>
                <p className="mt-4 max-w-3xl leading-7 text-gray-600">
                  Explore the 2027 calendar of VentureLab training, founder
                  events, and open classes, with confirmed details and
                  registration status in one place.
                </p>
              </div>
              <Link
                to="/events"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                View the Events &amp; Training Calendar
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="learning-options" className="bg-[#faf8f5] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="font-semibold uppercase tracking-[0.35em] text-purple-700">
                LEARN WITH VENTURELAB
              </p>
              <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
                Practical learning, built around your business
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Develop the clarity, capabilities, and systems to move your
                business forward through live programmes and online learning.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <FiUsers size={30} aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-2xl font-bold text-gray-900">
                  Live Cohort Training
                </h3>
                <p className="mt-4 leading-8 text-gray-600">
                  Learn alongside other founders in a guided, hands-on
                  programme. The Business Builder combines practical
                  frameworks, live sessions, and implementation support to
                  help you build a stronger business foundation.
                </p>
                <ul className="mt-6 space-y-3 text-gray-700">
                  <li>Business strategy, positioning, and customer growth</li>
                  <li>Operations, core workflows, and repeatable systems</li>
                  <li>Financial clarity and funding-readiness planning</li>
                </ul>
                <a
                  href={businessBuilderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-purple-800 transition hover:text-purple-950"
                >
                  Explore The Business Builder <FiArrowRight aria-hidden="true" />
                </a>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <FiYoutube size={30} aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-2xl font-bold text-gray-900">
                  Online Learning &amp; Masterclasses
                </h3>
                <p className="mt-4 leading-8 text-gray-600">
                  Explore practical business insights online and discover
                  upcoming focused masterclasses designed to help founders
                  make better decisions and strengthen day-to-day execution.
                </p>
                <ul className="mt-6 space-y-3 text-gray-700">
                  <li>Business fundamentals and strategy</li>
                  <li>Leadership, finance, and business operations</li>
                  <li>Practical ideas to apply to your next stage of growth</li>
                </ul>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-purple-800 transition hover:text-purple-950"
                >
                  Explore Summit Valor on YouTube{" "}
                  <FiArrowRight aria-hidden="true" />
                </a>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 border-l-2 border-purple-600 bg-[#faf8f5] p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-semibold uppercase tracking-[0.2em] text-purple-700">
                  PEOPLE &amp; STAFFING SUPPORT
                </p>
                <h2 className="mt-4 text-3xl font-bold text-gray-900">
                  Need the right people for your business?
                </h2>
                <p className="mt-4 max-w-3xl leading-8 text-gray-600">
                  VentureLab learning is focused on business owners. If your
                  business also needs additional capacity, Summit Valor can
                  help identify people whose skills fit the roles you need.
                  Hiring decisions remain with your business, and a suitable
                  match is not guaranteed.
                </p>
              </div>
              <Link
                to="/consultation-request/standard"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#211735] px-6 py-4 font-semibold text-white transition hover:bg-purple-800"
              >
                Discuss staffing needs
                <FiUsers />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="font-semibold uppercase tracking-[0.35em] text-purple-700">
                HOW WE TEACH
              </p>
              <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
                Our Learning Philosophy
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                A useful education should prepare you for the work, not just the
                next lesson.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-gray-200 bg-[#faf8f5] p-6 shadow-sm transition hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-bold leading-7 text-gray-900">
                    {principle}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#faf8f5] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-[36px] bg-[#1E1033] p-10 text-white shadow-2xl sm:p-14 lg:p-16"
            >
              <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
                    Build the Business You&apos;re Ready to Grow.
                  </h2>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-purple-100">
                    The Business Builder is a four-week implementation
                    programme for founders ready to turn scattered operations
                    into a clear, fundable, and repeatable business.
                  </p>
                </div>
                <div className="flex flex-col gap-4 lg:pt-10">
                  <a
                    href={businessBuilderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-purple-700 transition hover:bg-gray-100"
                  >
                    Reserve Your Spot on Nestuge
                    <FiArrowRight />
                  </a>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-7 py-4 font-semibold transition hover:bg-white hover:text-purple-700"
                  >
                    Subscribe on YouTube
                    <FiYoutube />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#14071f] py-24 text-white sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl px-6 text-center"
          >
            <FiBookOpen className="mx-auto text-purple-300" size={34} />
            <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
              Build Your Business With Summit Valor VentureLab.
            </h2>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-purple-100">
              Join The Business Builder for four weeks of practical
              implementation, structured operations, and a clear plan for
              funding and growth.
            </p>
            <a
              href={businessBuilderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-11 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-purple-700 transition hover:-translate-y-1 hover:bg-gray-100 hover:shadow-xl"
            >
              Reserve Your Early-Bird Spot on Nestuge
              <FiArrowRight />
            </a>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}