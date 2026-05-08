import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCapsules,
  FaHorse,
  FaLeaf,
  FaSearch,
  FaStethoscope,
  FaTools,
  FaUserTie,
  FaCheckCircle,
  FaHorseHead,
  FaShieldAlt,
  FaTruck,
  FaUserCheck,
} from "react-icons/fa";

import PublicNavbar from "../../components/public/PublicNavbar";

import Footer from "../../components/public/Footer";
import API from "../../api/axiosConfig";

function Home() {
  const categorySliderRef = useRef(null);

  const [categoryProducts, setCategoryProducts] = useState({
    Horses: [],
    Equipment: [],
    Trainers: [],
    Vets: [],
    Supplies: [],
    Medicines: [],
  });

  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    {
      title: "Horses",
      type: "horses",
      icon: <FaHorse />,
      link: "/marketplace?category=Horses",
    },
    {
      title: "Equipment",
      type: "equipment",
      icon: <FaTools />,
      link: "/marketplace?category=Equipment",
    },
    {
      title: "Trainers",
      type: "trainers",
      icon: <FaUserTie />,
      link: "/marketplace?category=Trainers",
    },
    {
      title: "Vets",
      type: "vets",
      icon: <FaStethoscope />,
      link: "/marketplace?category=Vets",
    },
    {
      title: "Supplies",
      type: "supplies",
      icon: <FaLeaf />,
      link: "/marketplace?category=Supplies",
    },
    {
      title: "Medicines",
      type: "medicines",
      icon: <FaCapsules />,
      link: "/marketplace?category=Medicines",
    },
  ];

  const loadHomeProducts = async () => {
    try {
      setIsLoading(true);

      const [
        horsesResponse,
        equipmentResponse,
        trainersResponse,
        vetsResponse,
        suppliesResponse,
        medicinesResponse,
      ] = await Promise.all([
        API.get("/horses"),
        API.get("/equipment"),
        API.get("/trainers"),
        API.get("/vets"),
        API.get("/supplies"),
        API.get("/medicines"),
      ]);

      const horses = horsesResponse.data.map((item) => ({
        id: item._id,
        type: "horses",
        title: item.title,
        category: "Horses",
        subCategory: item.discipline,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Seller",
      }));

      const equipment = equipmentResponse.data.map((item) => ({
        id: item._id,
        type: "equipment",
        title: item.name,
        category: "Equipment",
        subCategory: item.category,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Seller",
      }));

      const trainers = trainersResponse.data.map((item) => ({
        id: item._id,
        type: "trainers",
        title: item.name,
        category: "Trainers",
        subCategory: item.specialization,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: `${item.experienceYears} years experience`,
      }));

      const vets = vetsResponse.data.map((item) => ({
        id: item._id,
        type: "vets",
        title: item.name,
        category: "Vets",
        subCategory: item.specialization,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.emergencyAvailable
          ? "Emergency Available"
          : "Contact Clinic",
      }));

      const supplies = suppliesResponse.data.map((item) => ({
        id: item._id,
        type: "supplies",
        title: item.productName,
        category: "Supplies",
        subCategory: item.category,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Vendor",
      }));

      const medicines = medicinesResponse.data.map((item) => ({
        id: item._id,
        type: "medicines",
        title: item.name,
        category: "Medicines",
        subCategory: item.category,
        location: item.location,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Vendor",
      }));

      setCategoryProducts({
        Horses: horses,
        Equipment: equipment,
        Trainers: trainers,
        Vets: vets,
        Supplies: supplies,
        Medicines: medicines,
      });
    } catch (error) {
      console.log("Failed to load home products", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHomeProducts();
  }, []);

  const scrollMainCategorySlider = (direction) => {
    if (!categorySliderRef.current) return;

    categorySliderRef.current.scrollBy({
      left: direction === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  const scrollProductSlider = (categoryTitle, direction) => {
    const slider = document.getElementById(`slider-${categoryTitle}`);

    if (!slider) return;

    slider.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <PublicNavbar />

      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden bg-[#1F3D2B]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(31,61,43,0.92), rgba(31,61,43,0.72), rgba(31,61,43,0.38)), url('/hero-horse.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20">
          <div className="relative max-w-3xl">
            <div className="absolute -left-6 -top-8 hidden h-[115%] w-[92%] rounded-[2rem] border-l-[8px] border-t-[8px] border-b-[8px] border-[#E7CF63] md:block" />

            <div className="relative z-10 p-4 md:p-8">
              <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#E7CF63]">
                Sawar Bazar Marketplace
              </p>

              <h1 className="mt-5 text-5xl font-extrabold leading-tight text-white md:text-7xl">
                Shop Everything
                <span className="block text-[#E7CF63]">
                  For Your Horse
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-white/80">
                Buy horses, equipment, feed supplies, medicines, and connect
                with trainers and vets through one trusted equestrian
                marketplace.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/marketplace"
                  className="rounded-full bg-[#5F8757] px-9 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#4b7046]"
                >
                  Shop Now
                </Link>

                <Link
                  to="/marketplace?category=Horses"
                  className="rounded-full border border-white/60 px-9 py-4 text-base font-bold text-white transition hover:bg-white hover:text-[#1F3D2B]"
                >
                  View Horses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
       {/* WHY CHOOSE US SECTION */}
<section className="bg-white px-5 py-10">
  <div className="mx-auto max-w-[1500px]">
    <div className="text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#b8d8c0]">
        Why Choose Us
      </p>

      <h2 className="mt-3 text-3xl font-extrabold text-[#10291c] md:text-4xl">
        Why Trust Sawar Bazar?
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-gray-600">
        A trusted marketplace for horses, equipment, trainers, vets, supplies,
        and medicines in one place.
      </p>
    </div>

    <div className="mt-10 grid border-y border-[#dbe8dd] md:grid-cols-5">
      <div className="flex min-h-[120px] items-center gap-4 border-b border-[#dbe8dd] px-6 py-6 md:border-b-0 md:border-r">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f4e9] text-lg text-[#1F3D2B]">
          <FaUserCheck />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[#06150d]">
            Verified Listings
          </h3>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Cleaner and reliable marketplace posts
          </p>
        </div>
      </div>

      <div className="flex min-h-[120px] items-center gap-4 border-b border-[#dbe8dd] px-6 py-6 md:border-b-0 md:border-r">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f4e9] text-lg text-[#5F8757]">
          <FaHorseHead />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[#06150d]">
            Horse Focused
          </h3>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Built for horse owners and riders
          </p>
        </div>
      </div>

      <div className="flex min-h-[120px] items-center gap-4 border-b border-[#dbe8dd] px-6 py-6 md:border-b-0 md:border-r">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f4e9] text-lg text-[#1F3D2B]">
          <FaShieldAlt />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[#06150d]">
            Safe Browsing
          </h3>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Browse products with better clarity
          </p>
        </div>
      </div>

      <div className="flex min-h-[120px] items-center gap-4 border-b border-[#dbe8dd] px-6 py-6 md:border-b-0 md:border-r">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f4e9] text-lg text-[#7A4E2D]">
          <FaTruck />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[#06150d]">
            Local Access
          </h3>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Find sellers and services by city
          </p>
        </div>
      </div>

      <div className="flex min-h-[120px] items-center gap-4 px-6 py-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f4e9] text-lg text-[#5F8757]">
          <FaCheckCircle />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-[#06150d]">
            All In One
          </h3>
          <p className="mt-1 text-sm leading-5 text-gray-600">
            Horses, vets, trainers, feed, and more
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* SMALL CATEGORY SLIDER */}
      <section className="bg-[#F1F0E4] px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
                Quick Browse
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
                Marketplace Categories
              </h2>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button
                onClick={() => scrollMainCategorySlider("left")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#5F8757] text-[#5F8757] transition hover:bg-[#5F8757] hover:text-white"
              >
                <FaArrowLeft />
              </button>

              <button
                onClick={() => scrollMainCategorySlider("right")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#5F8757] text-[#5F8757] transition hover:bg-[#5F8757] hover:text-white"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div
            ref={categorySliderRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category, index) => (
              <Link
                key={category.title}
                to={category.link}
                className={`min-w-[210px] rounded-[1.5rem] p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                  index % 2 === 0
                    ? "bg-white text-[#1F3D2B]"
                    : "bg-[#5F8757] text-white"
                }`}
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl text-[#E7CF63] ${
                    index % 2 === 0 ? "bg-[#5F8757]" : "bg-[#1F3D2B]"
                  }`}
                >
                  {category.icon}
                </div>

                <h3 className="mt-4 text-xl font-extrabold">
                  {category.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY WITH PRODUCT SLIDERS */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
              Shop By Category
            </p>

            <h2 className="mt-3 text-4xl font-bold text-[#1F3D2B] md:text-5xl">
              Find what you need faster
            </h2>

            <p className="mt-5 leading-8 text-gray-700">
              Browse each category separately and open products directly from
              the slider.
            </p>
          </div>

          {isLoading ? (
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="font-semibold text-gray-600">
                Loading marketplace products...
              </p>
            </div>
          ) : (
            <div className="space-y-16">
              {categories.map((category) => {
                const products = categoryProducts[category.title] || [];

                return (
                  <div key={category.title}>
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 className="text-3xl font-extrabold text-[#1F3D2B]">
                        {category.title}
                      </h3>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            scrollProductSlider(category.title, "left")
                          }
                          className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#7A4E2D] text-[#7A4E2D] transition hover:bg-[#7A4E2D] hover:text-white md:flex"
                        >
                          <FaArrowLeft />
                        </button>

                        <button
                          onClick={() =>
                            scrollProductSlider(category.title, "right")
                          }
                          className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#7A4E2D] text-[#7A4E2D] transition hover:bg-[#7A4E2D] hover:text-white md:flex"
                        >
                          <FaArrowRight />
                        </button>

                        <Link
                          to={category.link}
                          className="rounded-full bg-[#1F3D2B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#7A4E2D]"
                        >
                          View All
                        </Link>
                      </div>
                    </div>

                    {products.length === 0 ? (
                      <div className="rounded-3xl bg-white p-7 shadow-sm">
                        <p className="font-semibold text-gray-600">
                          No products found in this category yet.
                        </p>
                      </div>
                    ) : (
                      <div
                        id={`slider-${category.title}`}
                        className="flex gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {products.slice(0, 10).map((item) => (
                          <Link
                            key={`${item.type}-${item.id}`}
                            to={`/marketplace/${item.type}/${item.id}`}
                            className="min-w-[280px] max-w-[280px] overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                          >
                            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]">
                              {item.imageUrl ? (
                                <img
                                  src={item.imageUrl}
                                  alt={item.title}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="text-center text-white">
                                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-2xl text-[#E7CF63]">
                                    {category.icon}
                                  </div>

                                  <p className="mt-3 text-sm font-bold uppercase tracking-widest text-white/80">
                                    Sawar Bazar
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className="p-5">
                              <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                                {item.subCategory || item.category}
                              </p>

                              <h4 className="mt-2 line-clamp-1 text-xl font-extrabold text-[#1F3D2B]">
                                {item.title}
                              </h4>

                              <p className="mt-2 line-clamp-1 text-sm font-medium text-gray-500">
                                {item.location || "Location not available"}
                              </p>

                              <p className="mt-3 line-clamp-2 min-h-[44px] text-sm leading-6 text-gray-600">
                                {item.description || "No description available."}
                              </p>

                              <div className="mt-4 flex items-center justify-between gap-3">
                                <p className="line-clamp-1 text-sm font-extrabold text-[#7A4E2D]">
                                  {item.price}
                                </p>

                                <span className="rounded-full bg-[#F7F1E3] px-3 py-2 text-xs font-bold text-[#1F3D2B]">
                                  Details
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SEARCH CTA */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-[#1F3D2B] p-8 text-white md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E7CF63]">
              Search Smarter
            </p>

            <h2 className="mt-3 text-4xl font-extrabold md:text-5xl">
              Find horses, equipment, vets, trainers, and supplies in one place
            </h2>

            <p className="mt-5 leading-8 text-white/75">
              Use the marketplace search to quickly filter listings by product,
              service, city, category, or description.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 text-[#1F3D2B]">
            <div className="flex items-center gap-3 rounded-2xl border border-[#eadfc8] px-5 py-4">
              <FaSearch className="text-[#7A4E2D]" />
              <span className="font-semibold text-gray-500">
                Search marketplace...
              </span>
            </div>

            <Link
              to="/marketplace"
              className="mt-5 block rounded-2xl bg-[#7A4E2D] px-6 py-4 text-center font-bold text-white transition hover:bg-[#5f3d24]"
            >
              Open Marketplace
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;