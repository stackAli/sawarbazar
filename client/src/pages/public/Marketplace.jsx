import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import {
  FaSearch,
  FaHorse,
  FaTools,
  FaUserTie,
  FaStethoscope,
  FaLeaf,
  FaCapsules,
  FaShoppingCart,
} from "react-icons/fa";

import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import API from "../../api/axiosConfig";

function Marketplace() {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();

  const [allItems, setAllItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const categories = [
    { name: "All", icon: <FaSearch /> },
    { name: "Horses", icon: <FaHorse /> },
    { name: "Equipment", icon: <FaTools /> },
    { name: "Trainers", icon: <FaUserTie /> },
    { name: "Vets", icon: <FaStethoscope /> },
    { name: "Supplies", icon: <FaLeaf /> },
    { name: "Medicines", icon: <FaCapsules /> },
  ];

  const loadMarketplaceData = async () => {
    try {
      setIsLoading(true);
      setMessage("");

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
        rawPrice: Number(item.price || 0),
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Seller",
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: true,
      }));

      const equipment = equipmentResponse.data.map((item) => ({
        id: item._id,
        type: "equipment",
        title: item.name,
        category: "Equipment",
        subCategory: item.category,
        location: item.location,
        rawPrice: Number(item.price || 0),
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Seller",
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: true,
      }));

      const trainers = trainersResponse.data.map((item) => ({
        id: item._id,
        type: "trainers",
        title: item.name,
        category: "Trainers",
        subCategory: item.specialization,
        location: item.location,
        rawPrice: 0,
        price: `${item.experienceYears} years experience`,
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: false,
      }));

      const vets = vetsResponse.data.map((item) => ({
        id: item._id,
        type: "vets",
        title: item.name,
        category: "Vets",
        subCategory: item.specialization,
        location: item.location,
        rawPrice: 0,
        price: item.emergencyAvailable
          ? "Emergency Available"
          : "Contact Clinic",
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: false,
      }));

      const supplies = suppliesResponse.data.map((item) => ({
        id: item._id,
        type: "supplies",
        title: item.productName,
        category: "Supplies",
        subCategory: item.category,
        location: item.location,
        rawPrice: Number(item.price || 0),
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Vendor",
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: true,
      }));

      const medicines = medicinesResponse.data.map((item) => ({
        id: item._id,
        type: "medicines",
        title: item.name,
        category: "Medicines",
        subCategory: item.category,
        location: item.location,
        rawPrice: Number(item.price || 0),
        price: item.price
          ? `Rs. ${Number(item.price).toLocaleString()}`
          : "Contact Vendor",
        description: item.description,
        imageUrl: item.imageUrl,
        canAddToCart: true,
      }));

      const combinedItems = [
        ...horses,
        ...equipment,
        ...trainers,
        ...vets,
        ...supplies,
        ...medicines,
      ];

      setAllItems(combinedItems);

      const categoryFromUrl = searchParams.get("category");

      if (categoryFromUrl) {
        setActiveCategory(categoryFromUrl);
        setFilteredItems(
          combinedItems.filter((item) => item.category === categoryFromUrl)
        );
      } else {
        setFilteredItems(combinedItems);
      }
    } catch (error) {
      setMessage(
        "Failed to load marketplace listings. Make sure backend is running."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMarketplaceData();
  }, []);

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");

    if (allItems.length > 0 && categoryFromUrl) {
      setActiveCategory(categoryFromUrl);
      filterItems(categoryFromUrl, search);
    }
  }, [searchParams, allItems]);

  const filterItems = (categoryValue = activeCategory, searchValue = search) => {
    let result = [...allItems];

    if (categoryValue !== "All") {
      result = result.filter((item) => item.category === categoryValue);
    }

    if (searchValue.trim() !== "") {
      const value = searchValue.toLowerCase();

      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(value) ||
          item.category?.toLowerCase().includes(value) ||
          item.subCategory?.toLowerCase().includes(value) ||
          item.location?.toLowerCase().includes(value) ||
          item.description?.toLowerCase().includes(value)
      );
    }

    setFilteredItems(result);
  };

  const handleCategoryFilter = (category) => {
    setActiveCategory(category);
    filterItems(category, search);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.trim() === "") {
      setSuggestions([]);
      setShowSuggestions(false);
      filterItems(activeCategory, "");
      return;
    }

    const lowerValue = value.toLowerCase();

    const matchedSuggestions = allItems
      .filter(
        (item) =>
          item.title?.toLowerCase().includes(lowerValue) ||
          item.category?.toLowerCase().includes(lowerValue) ||
          item.subCategory?.toLowerCase().includes(lowerValue) ||
          item.location?.toLowerCase().includes(lowerValue)
      )
      .slice(0, 6);

    setSuggestions(matchedSuggestions);
    setShowSuggestions(true);
    filterItems(activeCategory, value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    filterItems(activeCategory, search);
  };

  const handleSuggestionClick = (item) => {
    setSearch(item.title);
    setSuggestions([]);
    setShowSuggestions(false);
    setFilteredItems([item]);
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSuggestions([]);
    setShowSuggestions(false);
    setFilteredItems(allItems);
  };

  const handleAddToCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    if (!item.canAddToCart) return;

    addToCart({
      id: item.id,
      type: item.type,
      title: item.title,
      category: item.category,
      subCategory: item.subCategory,
      location: item.location,
      rawPrice: item.rawPrice,
      price: item.price,
      imageUrl: item.imageUrl,
    });

    setMessage(`${item.title} added to cart`);
  };

  const getCategoryIcon = (category) => {
    if (category === "Horses") return <FaHorse />;
    if (category === "Equipment") return <FaTools />;
    if (category === "Trainers") return <FaUserTie />;
    if (category === "Vets") return <FaStethoscope />;
    if (category === "Supplies") return <FaLeaf />;
    if (category === "Medicines") return <FaCapsules />;
    return <FaSearch />;
  };

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <PublicNavbar />

      <main>
        {/* HERO */}
        <section
          className="relative overflow-hidden px-5 py-12 text-white md:py-14"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(31,61,43,0.90), rgba(31,61,43,0.66), rgba(31,61,43,0.28)), url('/marketplace-hero.png')",
            backgroundSize: "100% auto",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
          }}
        >
          <div className="absolute inset-0 bg-[#1F3D2B]/10" />

          <div className="relative mx-auto max-w-[1500px]">
            <div className="max-w-lg">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7CF63]">
                Sawar Bazar Marketplace
              </p>

              <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
                Explore The Best
                <span className="block text-[#E7CF63]">
                  Horse Marketplace
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-6 text-white/80">
                Browse horses, riding equipment, trainers, vets, feed supplies,
                and medicines from one trusted equestrian platform.
              </p>

              <div className="mt-5 grid max-w-md gap-2 sm:grid-cols-3">
                <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
                  <p className="text-[9px] uppercase tracking-widest text-white/60">
                    Listings
                  </p>
                  <h2 className="mt-1 text-lg font-bold">{allItems.length}</h2>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
                  <p className="text-[9px] uppercase tracking-widest text-white/60">
                    Categories
                  </p>
                  <h2 className="mt-1 text-lg font-bold">6</h2>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
                  <p className="text-[9px] uppercase tracking-widest text-white/60">
                    Cart Ready
                  </p>
                  <h2 className="mt-1 text-lg font-bold">Live</h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEARCH + FILTER */}
        <section className="relative z-20 mx-auto -mt-7 max-w-5xl px-5">
          <form
            onSubmit={handleSearchSubmit}
            className="rounded-[1.4rem] border border-[#eadfc8] bg-white p-3.5 shadow-xl"
          >
            <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
              <div className="relative">
                <div className="flex items-center rounded-xl border border-[#eadfc8] bg-[#FBF8EF] px-4">
                  <FaSearch className="mr-3 text-sm text-[#7A4E2D]" />

                  <input
                    type="text"
                    value={search}
                    onChange={handleSearchChange}
                    onFocus={() => {
                      if (suggestions.length > 0) setShowSuggestions(true);
                    }}
                    placeholder="Search horses, saddles, trainers, vets, city..."
                    className="h-10 w-full bg-transparent py-2 text-sm font-medium text-[#1F3D2B] outline-none placeholder:text-gray-400"
                  />
                </div>

                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-[110%] z-50 overflow-hidden rounded-xl border border-[#eadfc8] bg-white shadow-2xl">
                    {suggestions.map((item) => (
                      <button
                        key={`${item.type}-${item.id}`}
                        type="button"
                        onClick={() => handleSuggestionClick(item)}
                        className="block w-full border-b border-[#f0e6d2] px-4 py-3 text-left transition hover:bg-[#F7F1E3]"
                      >
                        <p className="text-sm font-bold text-[#1F3D2B]">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs font-medium text-gray-500">
                          {item.category}
                          {item.subCategory ? ` • ${item.subCategory}` : ""}
                          {item.location ? ` • ${item.location}` : ""}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#1F3D2B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#294f39]"
              >
                Search
              </button>

              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl border border-[#7A4E2D] px-5 py-2.5 text-sm font-bold text-[#7A4E2D] transition hover:bg-[#7A4E2D] hover:text-white"
              >
                Clear
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => handleCategoryFilter(category.name)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                    activeCategory === category.name
                      ? "bg-[#7A4E2D] text-white shadow-md"
                      : "bg-[#F7F1E3] text-[#1F3D2B] hover:bg-[#eadfc8]"
                  }`}
                >
                  <span className="text-[11px]">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </form>
        </section>

        {/* RESULTS */}
        <section className="mx-auto max-w-[1600px] px-5 py-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7A4E2D]">
                Marketplace Results
              </p>

              <h2 className="mt-1.5 text-2xl font-extrabold text-[#1F3D2B] md:text-3xl">
                {activeCategory === "All"
                  ? "All Marketplace Listings"
                  : activeCategory}
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-600">
                Showing {filteredItems.length} result(s)
              </p>
            </div>

            <Link
              to="/cart"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F3D2B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#294f39]"
            >
              <FaShoppingCart />
              View Cart
            </Link>
          </div>

          {message && (
            <div className="mt-5 rounded-xl bg-white p-4 text-sm font-semibold text-[#7A4E2D] shadow-sm">
              {message}
            </div>
          )}

          {isLoading ? (
            <div className="mt-7 rounded-2xl bg-white p-8 shadow-sm">
              <p className="font-medium text-gray-600">
                Loading marketplace listings...
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="mt-7 rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-[#1F3D2B]">
                No listings found
              </h3>

              <p className="mt-2 text-gray-600">
                Try another search term or explore a different category.
              </p>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
              {filteredItems.map((item) => (
                <div
                  key={`${item.type}-${item.id}`}
                  className="group overflow-hidden rounded-[1rem] border border-[#eadfc8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link to={`/marketplace/${item.type}/${item.id}`}>
                    <div className="relative h-28 overflow-hidden bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <div className="text-center text-white">
                            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm text-[#E7CF63]">
                              {getCategoryIcon(item.category)}
                            </div>

                            <p className="mt-1.5 text-[9px] font-bold uppercase tracking-widest text-white/80">
                              Sawar Bazar
                            </p>
                          </div>
                        </div>
                      )}

                      <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#1F3D2B]">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3">
                      <p className="line-clamp-1 text-[9px] font-bold uppercase tracking-widest text-[#7A4E2D]">
                        {item.subCategory || "General"}
                      </p>

                      <h3 className="mt-1 line-clamp-1 text-sm font-extrabold text-[#1F3D2B]">
                        {item.title}
                      </h3>

                      <p className="mt-1 line-clamp-1 text-[11px] font-medium text-gray-500">
                        {item.location || "Location not available"}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#f0e6d2] pt-2.5">
                        <p className="line-clamp-1 text-[11px] font-extrabold text-[#7A4E2D]">
                          {item.price}
                        </p>

                        <span className="rounded-full bg-[#1F3D2B] px-2.5 py-1 text-[10px] font-bold text-white transition group-hover:bg-[#7A4E2D]">
                          Details
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="px-3 pb-3">
                    {item.canAddToCart ? (
                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(e, item)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7A4E2D] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#1F3D2B]"
                      >
                        <FaShoppingCart />
                        Add to Cart
                      </button>
                    ) : (
                      <p className="rounded-xl bg-[#F7F1E3] px-3 py-2 text-center text-xs font-bold text-[#1F3D2B]">
                        Service Listing
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Marketplace;