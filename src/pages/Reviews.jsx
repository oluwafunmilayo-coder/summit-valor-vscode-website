import { FiExternalLink, FiStar } from "react-icons/fi";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ReviewCard from "../components/ReviewCard";
import { googleReviewsUrl, reviews } from "../data/reviews";

const founderConversations = [
  {
    name: "Stellamaris Aloba",
    image: "/founder-conversations/stellamaris-aloba.png",
  },
  {
    name: "Ayodeji Awosika",
    image: "/founder-conversations/ayodeji-awosika.png",
  },
];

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

        <section className="bg-[#F7F7F7] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
                Founder conversations
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                A few faces from our founder community.
              </h2>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {founderConversations.map(({ name, image }) => (
                <figure
                  key={name}
                  className="flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6"
                >
                  <img
                    src={image}
                    alt={`Portrait of ${name}`}
                    width="80"
                    height="80"
                    className="h-20 w-20 shrink-0 rounded-full object-cover"
                    loading="lazy"
                  />
                  <figcaption>
                    <p className="font-semibold text-[#24212B]">{name}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      Founder conversation
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
