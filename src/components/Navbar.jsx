import { useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink, useLocation } from "react-router-dom";

const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
];

const resources = [
  { label: "VentureLab", to: "/venturelab" },
  { label: "VentureLab Events & Training Calendar", to: "/events" },
  { label: "The Founder Room", to: "/founder-room" },
  { label: "Opportunities Board", to: "/opportunityboard" },
  { label: "Valor Talent", to: "/valor-talent" },
  { label: "SOP Templates", to: "/blog/sop-starter-kit" },
];

const bookingUrl = "/consultation-request/in-depth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);
  const activeResource = resources.some(({ to }) => pathname.startsWith(to));

  const linkClass = ({ isActive }) =>
    `rounded-md px-2 py-2 text-sm font-medium transition ${
      isActive ? "text-purple-200" : "text-white/85 hover:text-white"
    }`;

  return (
    <header>
      <nav
        aria-label="Main navigation"
        className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#211735]/95 text-white shadow-sm backdrop-blur-md"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-3"
            aria-label="Summit Valor home"
          >
            <img
              src="/summit-valor-logo.png"
              alt=""
              width="48"
              height="48"
              className="h-10 w-auto"
            />
            <span className="truncate text-lg font-semibold tracking-tight sm:text-xl">
              Summit Valor
            </span>
          </Link>

          <div className="hidden items-center gap-4 lg:flex">
            {navigationLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={linkClass}
              >
                {label}
              </NavLink>
            ))}
            <details className="group relative">
              <summary
                className={`flex cursor-pointer list-none items-center gap-1 rounded-md px-2 py-2 text-sm font-medium transition marker:hidden ${
                  activeResource
                    ? "text-purple-200"
                    : "text-white/85 hover:text-white"
                }`}
              >
                Resources
                <FiChevronDown
                  aria-hidden="true"
                  className="transition group-open:rotate-180"
                />
              </summary>
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-purple-100 bg-white p-2 text-[#24212B] shadow-xl">
                {resources.map(({ label, to }) => (
                  <Link
                    key={to}
                    to={to}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-purple-50 hover:text-[#5B21B6]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </details>
            <NavLink to="/reviews" className={linkClass}>
              Reviews
            </NavLink>
            <Link
              to={bookingUrl}
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[#7651C9] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5B21B6]"
            >
              Book a Diagnostic
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-200 lg:hidden"
          >
            {menuOpen ? <FiX size={25} /> : <FiMenu size={25} />}
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 bg-[#211735] px-5 py-4 shadow-lg sm:px-8 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigationLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 font-medium transition ${
                      isActive
                        ? "bg-white/10 text-purple-200"
                        : "text-white hover:bg-white/10"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <details className="group rounded-lg text-white">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 font-medium marker:hidden">
                  Resources
                  <FiChevronDown
                    aria-hidden="true"
                    className="transition group-open:rotate-180"
                  />
                </summary>
                <div className="mb-2 ml-3 border-l border-white/20 pl-3">
                  {resources.map(({ label, to }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-2.5 text-sm text-purple-100 transition hover:bg-white/10 hover:text-white"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </details>
              <NavLink
                to="/reviews"
                onClick={closeMenu}
                className={linkClass}
              >
                Reviews
              </NavLink>
              <Link
                to={bookingUrl}
                onClick={closeMenu}
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#7651C9] px-5 py-3 font-semibold text-white transition hover:bg-[#5B21B6]"
              >
                Book a Diagnostic
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
