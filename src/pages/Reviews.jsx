import { FiArrowRight, FiExternalLink, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ReviewCard from "../components/ReviewCard";
import { googleReviewsUrl, reviews } from "../data/reviews";

export default function Reviews() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main className="pt-20">
        <section className="bg-[#211735] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
              Client reviews
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Real progress, in our clients&apos; words.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              See what founders and business leaders have shared about working
              with Summit Valor.
            </p>
            <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-5 py-4">
              <p className="text-4xl font-semibold">4.8</p>
              <div>
                <div
                  className="flex gap-1 text-purple-200"
                  role="img"
                  aria-label="Rated 4.8 out of 5 on Google"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <FiStar
                      key={index}
                      className="h-5 w-5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm text-slate-300">Google rating</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-5 md:grid-cols-2">
              {reviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#4C1D95] sm:w-auto"
            >
              Verify &amp; Read All Reviews on Google{" "}
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="bg-[#F8F6FC] py-14 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Your business, your next step
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Let&apos;s turn the challenge into a clear plan.
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Book a focused conversation about your business priorities,
                operations, and readiness to grow.
              </p>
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
