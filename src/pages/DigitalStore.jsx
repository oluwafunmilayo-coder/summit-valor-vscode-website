import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import DigitalProductCard from "../components/DigitalProductCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import digitalProducts from "../data/digitalProducts";

export default function DigitalStore() {
  return (
    <div className="bg-white text-[#24212B]">
      <Navbar />
      <main>
        <section className="bg-[#F5F5F7] pt-28 sm:pt-32">
          <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 font-semibold text-[#5B21B6] transition hover:gap-3"
            >
              <FiArrowLeft aria-hidden="true" />
              Explore free resources
            </Link>
            <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-[#5B21B6]">
              Summit Valor Digital Store
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Practical tools for building better businesses.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Browse digital templates, workbooks, and business guides created
              to help you build stronger systems and take practical next steps.
              New products will be added here as they become available.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F5F7] pb-16 sm:pb-20">
          <div className="mx-auto max-w-7xl space-y-6 px-6 sm:px-8 lg:px-12">
            {digitalProducts.map((product) => (
              <DigitalProductCard
                key={product.id}
                product={product}
                showBenefits
              />
            ))}
            <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center leading-7 text-gray-600">
              More digital books and business tools are in development. Check
              back for new releases.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
