import { FaXTwitter } from "react-icons/fa6";
import { FiArrowRight, FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About Summit Valor", to: "/about" },
  { label: "Client Reviews", to: "/reviews" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const ecosystemLinks = [
  { label: "VentureLab", to: "/venturelab" },
  { label: "VentureLab Events & Training Calendar", to: "/events" },
  { label: "The Founder Room", to: "/founder-room" },
  { label: "Opportunities Board", to: "/opportunityboard" },
  { label: "Valor Talent", to: "/valor-talent" },
  { label: "SOP Templates", to: "/blog/sop-starter-kit" },
];

const socialLinks = [
  {
    label: "Summit Valor on LinkedIn",
    href: "https://linkedin.com/company/summit-valor",
    icon: FiLinkedin,
  },
  {
    label: "@summitvalor_ on Instagram",
    href: "https://instagram.com/summitvalor_",
    icon: FiInstagram,
  },
  {
    label: "Summit Valor on Facebook",
    href: "https://facebook.com/summitvalor",
    icon: FiFacebook,
  },
  {
    label: "Summit Valor on X",
    href: "https://x.com/Summit_valor",
    icon: FaXTwitter,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <section className="bg-purple-50 py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
              Build with confidence
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-[#24212B] sm:text-3xl">
              Ready for clearer operations and a stronger next step?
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

      <footer className="bg-[#211735] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.9fr] lg:gap-12">
            <div>
              <Link
                to="/"
                aria-label="Summit Valor home"
                className="inline-flex items-center gap-3"
              >
                <img
                  src="/summit-valor-logo.png"
                  alt=""
                  width="48"
                  height="48"
                  className="h-11 w-auto"
                />
                <span className="text-xl font-semibold">Summit Valor</span>
              </Link>
              <p className="mt-5 max-w-sm leading-7 text-purple-100">
                The record label for startups and growing businesses. We shape
                founder ambition into strategic clarity, scalable systems, and
                funding readiness through investor-grade plans, pitch decks,
                SOPs, and practical execution support.
              </p>
              <div
                className="mt-5 flex gap-3"
                aria-label="Summit Valor social media"
              >
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-purple-100 transition hover:border-purple-300 hover:text-white"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3">
                {quickLinks.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-purple-100 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
                Ecosystem
              </h3>
              <ul className="mt-5 space-y-3">
                {ecosystemLinks.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-purple-100 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
                Start a Conversation
              </h3>
              <p className="mt-5 leading-7 text-purple-100">
                Choose a consultation to talk through your business stage,
                priorities, and next steps.
              </p>
              <Link
                to="/consultation-request/in-depth"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-purple-200 transition hover:text-white"
              >
                Book a Diagnostic <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-sm text-purple-200">
            <p>&copy; {year} Summit Valor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
