import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import ModuleCard from "../../components/public/ModuleCard";

function Services() {
  const services = [
    {
      icon: "🌾",
      title: "Feed & Supplies",
      description:
        "Browse hay, grains, salt licks, supplements, and bedding materials.",
    },
    {
      icon: "💊",
      title: "Medicine Directory",
      description:
        "Find equine medicines including antibiotics, dewormers, vitamins, and wound care.",
    },
    {
      icon: "🩺",
      title: "Veterinary Services",
      description:
        "Discover equine vets for emergency and specialist care.",
    },
  ];

  return (
    <div className="bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
          Services
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#1F3D2B]">
          Equestrian services and supplies
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((item) => (
            <ModuleCard key={item.title} {...item} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Services;