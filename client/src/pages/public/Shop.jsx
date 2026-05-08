import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import FeaturedCard from "../../components/public/FeaturedCard";

function Shop() {
  const products = [
    {
      title: "Leather Saddle",
      category: "Tack",
      location: "Rawalpindi",
      price: "Rs. 45,000",
    },
    {
      title: "Bridle Set",
      category: "Equipment",
      location: "Lahore",
      price: "Rs. 12,500",
    },
    {
      title: "Grooming Kit",
      category: "Stable Tools",
      location: "Karachi",
      price: "Rs. 8,000",
    },
  ];

  return (
    <div className="bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
          Equipment & Tack
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#1F3D2B]">
          Shop equestrian equipment
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((item) => (
            <FeaturedCard key={item.title} {...item} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Shop;