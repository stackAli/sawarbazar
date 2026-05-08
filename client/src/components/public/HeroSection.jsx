import { Link } from "react-router-dom";

function HeroSection() {
  const stats = [
    { value: "500+", label: "Listings" },
    { value: "50+", label: "Trainers" },
    { value: "25+", label: "Cities" },
    { value: "24/7", label: "Vet Discovery" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F1E3]">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#C89B3C]/20 blur-3xl" />
      <div className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-[#1F3D2B]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Pakistan’s Horse Industry Online
          </p>

          <h1 className="mt-5 text-5xl font-extrabold leading-tight text-[#1F3D2B] md:text-7xl">
            Buy, Sell & Discover Everything Equestrian
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-700">
            Sawar Bazar connects horse buyers, sellers, trainers,
            veterinarians, feed suppliers, medicine vendors, and equipment
            sellers through one trusted digital marketplace.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/marketplace"
              className="rounded-full bg-[#1F3D2B] px-7 py-4 text-center font-semibold text-white transition hover:bg-[#152b1e]"
            >
              Explore Marketplace
            </Link>

            <Link
              to="/register"
              className="rounded-full border border-[#7A4E2D] px-7 py-4 text-center font-semibold text-[#7A4E2D] transition hover:bg-[#7A4E2D] hover:text-white"
            >
              Create Listing
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/80 p-4 shadow-sm">
                <h3 className="text-2xl font-bold text-[#1F3D2B]">{item.value}</h3>
                <p className="text-sm text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] bg-white p-4 shadow-2xl">
            <div className="flex min-h-[430px] items-end overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C] p-8">
              <div className="rounded-3xl bg-white/90 p-6 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-widest text-[#7A4E2D]">
                  Featured Listing
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#1F3D2B]">
                  Marwari Stallion
                </h2>
                <p className="mt-2 text-gray-700">
                  Tent pegging trained • Lahore • Rs. 850,000
                </p>
                <button className="mt-5 rounded-full bg-[#1F3D2B] px-5 py-3 text-sm font-semibold text-white">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl md:block">
            <p className="text-sm font-semibold text-gray-500">Trusted by</p>
            <p className="text-2xl font-bold text-[#1F3D2B]">Horse Owners</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;