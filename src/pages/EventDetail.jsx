import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiMapPin,
  FiVideo,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { upcomingEvents } from "../data/eventsData";

function StatusBadge({ children }) {
  const styles =
    children === "Coming Soon"
      ? "bg-amber-50 text-amber-900 ring-amber-200"
      : "bg-purple-50 text-purple-900 ring-purple-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}
    >
      {children}
    </span>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-purple-700">
        <Icon aria-hidden="true" />
        {label}
      </div>
      <p className="mt-3 font-medium leading-7 text-gray-900">{value}</p>
    </div>
  );
}

function RegistrationAction({ href, children, secondary = false }) {
  const className = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-semibold tracking-wide transition ${
    secondary
      ? "border border-purple-200 bg-white text-purple-900 hover:bg-purple-50"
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
    >
      {children}
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function EventDetail({ eventId }) {
  const event = upcomingEvents.find(({ id }) => id === eventId);

  if (!event) {
    return (
      <>
        <Navbar />
        <main className="min-h-[60vh] bg-[#fbfaff] px-6 pb-20 pt-40 text-center">
          <h1 className="font-serif text-4xl font-medium text-[#241B35]">
            Event not found
          </h1>
          <Link
            to="/events"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-purple-800"
          >
            <FiArrowLeft aria-hidden="true" /> Back to the calendar
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const isFounderExperience = event.id === "founder-experience";

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#211735] pb-20 pt-36 text-white sm:pb-24 sm:pt-40">
          <div className="absolute -right-36 -top-20 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-[150px]" />
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-4xl"
            >
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-200 transition hover:text-white"
              >
                <FiArrowLeft aria-hidden="true" /> 2027 Events &amp; Training
                Calendar
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-purple-300">
                  EVENT {event.number}
                  {event.format ? ` · ${event.format}` : ""}
                </p>
                <StatusBadge>{event.status}</StatusBadge>
              </div>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-7xl">
                {event.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-purple-100">
                {event.description}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#fbfaff] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="grid gap-5 md:grid-cols-3">
              <Detail
                icon={FiCalendar}
                label="Date"
                value={event.date}
              />
              <Detail
                icon={isFounderExperience ? FiVideo : FiMapPin}
                label="Mode"
                value={event.mode}
              />
              <Detail
                icon={FiMapPin}
                label={isFounderExperience ? "Organiser" : "Location"}
                value={
                  isFounderExperience
                    ? event.organiser
                    : event.location
                }
              />
            </div>

            {isFounderExperience ? (
              <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
                <section className="rounded-3xl border border-purple-100 bg-white p-7 sm:p-9">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                    TICKET CATEGORIES
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {event.tickets.map((ticket) => (
                      <div
                        key={ticket.name}
                        className="rounded-2xl border border-purple-100 bg-[#fbfaff] p-5"
                      >
                        <p className="text-sm text-gray-600">{ticket.name}</p>
                        <p className="mt-2 text-2xl font-bold text-[#32185F]">
                          {ticket.price}
                        </p>
                      </div>
                    ))}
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
                    <RegistrationAction href={event.ticketUrl}>
                      GET YOUR EVENT TICKET
                    </RegistrationAction>
                    <RegistrationAction
                      href={event.pitchApplicationUrl}
                      secondary
                    >
                      APPLY TO PITCH
                    </RegistrationAction>
                  </div>
                </section>

                <aside className="rounded-3xl border border-purple-100 bg-[#f4efff] p-7 sm:p-9">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                    FOUNDER PITCH APPLICATIONS
                  </p>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-[#241B35] sm:text-3xl">
                    A separate selection process
                  </h2>
                  <p className="mt-5 leading-7 text-gray-700">
                    Entrepreneurs interested in presenting their businesses
                    can apply through a separate selection process. Selected
                    founders will receive complimentary pitching
                    participation. Pitching applications are not audience
                    tickets.
                  </p>
                </aside>
              </div>
            ) : (
              <section className="mt-10 rounded-3xl border border-purple-100 bg-white p-7 sm:p-9">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">
                    EVENT UPDATES
                  </p>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-[#241B35] sm:text-3xl">
                    Stay informed as details are confirmed.
                  </h2>
                  <p className="mt-4 leading-7 text-gray-600">
                    The exact date and location will be announced when
                    confirmed. Send a request to receive updates about The
                    Business Table.
                  </p>
                  <a
                    href={event.updatesUrl}
                    className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95]"
                  >
                    EVENT UPDATES / REGISTER INTEREST
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </section>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
