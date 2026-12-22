import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiVideo,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  openClasses,
  trainingPrograms,
  upcomingEvents,
} from "../data/eventsData";

const statusStyles = {
  "Registration Open": "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Upcoming: "bg-purple-50 text-purple-800 ring-purple-200",
  "Coming Soon": "bg-amber-50 text-amber-800 ring-amber-200",
};

function StatusBadge({ children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[children] || statusStyles.Upcoming
      }`}
    >
      {children}
    </span>
  );
}

function RegistrationAction({ href, children, secondary = false, ...props }) {
  const className = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-semibold tracking-wide transition ${
    secondary
      ? "border border-purple-200 bg-white text-purple-900 hover:border-purple-400 hover:bg-purple-50"
      : "bg-[#5B21B6] text-white hover:bg-[#4C1D95]"
  } ${
    href
      ? ""
      : "!cursor-not-allowed border border-gray-200 bg-gray-100 text-gray-500 hover:bg-gray-100"
  }`;

  if (!href) {
    return (
      <button type="button" disabled aria-disabled="true" className={className}>
        {children}
        <FiArrowRight aria-hidden="true" />
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function EventDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 shrink-0 text-purple-700" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
          {label}
        </p>
        <p className="mt-1 font-medium leading-6 text-gray-900">{value}</p>
      </div>
    </div>
  );
}

export default function Events() {
  const [ventureLab] = trainingPrograms;
  const [founderExperience, businessTable] = upcomingEvents;

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#211735] pb-20 pt-36 text-white sm:pb-24 sm:pt-40">
          <div className="absolute -right-36 -top-20 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-[150px]" />
          <div className="absolute -bottom-48 left-[-8rem] h-[360px] w-[360px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-purple-300">
                SUMMIT VALOR ENTERPRISES
              </p>
              <h1 className="mt-6 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-7xl">
                2027 Events &amp; Training Calendar
              </h1>
              <p className="mt-6 text-lg font-medium leading-8 text-purple-100 sm:text-xl">
                Building businesses. Developing founders. Creating
                opportunities.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#training"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Training &amp; Development <FiArrowRight aria-hidden="true" />
                </a>
                <a
                  href="#events"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Upcoming Events <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="training" className="scroll-mt-24 bg-[#fbfaff] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col gap-4 border-b border-purple-100 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                  01 / TRAINING &amp; DEVELOPMENT
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#241B35] sm:text-4xl">
                  Venture building, made practical.
                </h2>
              </div>
              <StatusBadge>Registration Open</StatusBadge>
            </div>

            <article className="overflow-hidden rounded-[2rem] border border-purple-100 bg-white shadow-[0_24px_70px_rgba(54,34,91,0.08)]">
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-7 sm:p-10 lg:p-12">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                    COHORT 01 · VENTURE LAB
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#241B35] sm:text-4xl">
                    {ventureLab.title}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-purple-800">
                    {ventureLab.programme}
                  </p>
                  <p className="mt-6 max-w-2xl leading-8 text-gray-600">
                    {ventureLab.description}
                  </p>
                  <div className="mt-8 grid gap-5 border-t border-gray-100 pt-7 sm:grid-cols-2">
                    <EventDetail
                      icon={FiClock}
                      label="Duration"
                      value={ventureLab.duration}
                    />
                    <EventDetail
                      icon={FiVideo}
                      label="Mode"
                      value={ventureLab.mode}
                    />
                    <EventDetail
                      icon={FiCalendar}
                      label="Start date"
                      value={ventureLab.startDate}
                    />
                    <EventDetail
                      icon={FiCalendar}
                      label="End date"
                      value={ventureLab.endDate}
                    />
                  </div>
                </div>

                <aside className="flex flex-col justify-between bg-[#f4efff] p-7 sm:p-10 lg:p-12">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                      PROGRAMME INVESTMENT
                    </p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <div className="rounded-2xl border border-purple-200/80 bg-white p-5">
                        <p className="text-sm font-medium text-gray-600">
                          Early Bird
                        </p>
                        <p className="mt-2 text-2xl font-bold text-[#32185F]">
                          {ventureLab.earlyBirdFee}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-purple-200/80 bg-white p-5">
                        <p className="text-sm font-medium text-gray-600">
                          Regular Fee
                        </p>
                        <p className="mt-2 text-2xl font-bold text-[#32185F]">
                          {ventureLab.regularFee}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <a
                      href={ventureLab.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                    >
                      APPLY FOR VENTURE LAB <FiArrowUpRight aria-hidden="true" />
                    </a>
                    <Link
                      to={ventureLab.path}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 font-semibold text-purple-800 transition hover:text-purple-950"
                    >
                      VIEW VENTURE LAB DETAILS <FiArrowRight aria-hidden="true" />
                    </Link>
                    <p className="mt-3 text-center text-sm text-gray-600">
                      Applications are handled through Nestuge.
                    </p>
                  </div>
                </aside>
              </div>
            </article>
          </div>
        </section>

        <section id="events" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-10 border-b border-purple-100 pb-7">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                02 / UPCOMING EVENTS
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#241B35] sm:text-4xl">
                Gather. Share. Move business forward.
              </h2>
            </div>

            <article className="overflow-hidden rounded-[2rem] border border-purple-100 bg-[#fbfaff] shadow-[0_24px_70px_rgba(54,34,91,0.08)]">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="bg-[#211735] p-7 text-white sm:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
                      EVENT {founderExperience.number} ·{" "}
                      {founderExperience.format}
                    </p>
                    <StatusBadge>{founderExperience.status}</StatusBadge>
                  </div>
                  <h3 className="mt-7 font-serif text-4xl font-medium leading-tight sm:text-5xl">
                    {founderExperience.title}
                  </h3>
                  <p className="mt-6 leading-8 text-purple-100">
                    {founderExperience.description}
                  </p>
                  <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
                    <EventDetail
                      icon={FiCalendar}
                      label="Date"
                      value={founderExperience.date}
                    />
                    <EventDetail
                      icon={FiVideo}
                      label="Mode"
                      value={founderExperience.mode}
                    />
                    <EventDetail
                      icon={FiMapPin}
                      label="Organiser"
                      value={founderExperience.organiser}
                    />
                  </div>
                </div>

                <div className="p-7 sm:p-10 lg:p-12">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                      TICKET CATEGORIES
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {founderExperience.tickets.map((ticket) => (
                        <div
                          key={ticket.name}
                          className="rounded-2xl border border-purple-100 bg-white p-4"
                        >
                          <p className="text-sm leading-5 text-gray-600">
                            {ticket.name}
                          </p>
                          <p className="mt-2 text-xl font-bold text-[#32185F]">
                            {ticket.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 rounded-2xl border border-purple-100 bg-white p-5 sm:p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                      FOUNDER PITCH APPLICATIONS
                    </p>
                    <p className="mt-3 leading-7 text-gray-700">
                      Entrepreneurs interested in presenting their businesses
                      can apply through a separate selection process. Selected
                      founders will receive complimentary pitching
                      participation. Pitching applications are not audience
                      tickets.
                    </p>
                  </div>

                  <p
                    id="founder-experience-registration-status"
                    className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
                  >
                    Ticket registration and pitch applications are coming
                    soon. Their registration links will be provided
                    separately.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <RegistrationAction
                      href={founderExperience.ticketUrl}
                      aria-describedby="founder-experience-registration-status"
                    >
                      GET YOUR EVENT TICKET
                    </RegistrationAction>
                    <RegistrationAction
                      href={founderExperience.pitchApplicationUrl}
                      secondary
                      aria-describedby="founder-experience-registration-status"
                    >
                      APPLY TO PITCH
                    </RegistrationAction>
                  </div>
                  <Link
                    to={founderExperience.path}
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-purple-800 transition hover:text-purple-950"
                  >
                    VIEW EVENT DETAILS <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article className="mt-8 grid overflow-hidden rounded-[2rem] border border-purple-100 bg-white shadow-[0_20px_60px_rgba(54,34,91,0.06)] lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-[#f4efff] p-7 sm:p-10">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                    EVENT {businessTable.number}
                  </p>
                  <StatusBadge>{businessTable.status}</StatusBadge>
                </div>
                <h3 className="mt-6 font-serif text-3xl font-medium text-[#241B35] sm:text-4xl">
                  {businessTable.title}
                </h3>
                <div className="mt-7 space-y-5">
                  <EventDetail
                    icon={FiCalendar}
                    label="Date"
                    value={businessTable.date}
                  />
                  <EventDetail
                    icon={FiMapPin}
                    label="Mode"
                    value={businessTable.mode}
                  />
                  <EventDetail
                    icon={FiMapPin}
                    label="Location"
                    value={businessTable.location}
                  />
                </div>
              </div>
              <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-12">
                <p className="max-w-3xl leading-8 text-gray-600">
                  {businessTable.description}
                </p>
                <a
                  href={businessTable.updatesUrl}
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                >
                  EVENT UPDATES / REGISTER INTEREST
                  <FiArrowUpRight aria-hidden="true" />
                </a>
                <Link
                  to={businessTable.path}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-purple-800 transition hover:text-purple-950"
                >
                  VIEW EVENT DETAILS <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[#f5f1fc] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-10 border-b border-purple-200 pb-7">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                03 / MORE TRAINING &amp; OPEN CLASSES
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#241B35] sm:text-4xl">
                Professional learning, coming soon.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                More professional training and open classes are in development.
                Programme dates and fees will be shared when confirmed.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {openClasses.map((programme, index) => (
                <motion.article
                  key={programme}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex min-h-40 flex-col justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-sm"
                >
                  <h3 className="max-w-sm text-lg font-semibold leading-7 text-[#2B2140]">
                    {programme}
                  </h3>
                  <div className="mt-5">
                    <StatusBadge>Coming Soon</StatusBadge>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
