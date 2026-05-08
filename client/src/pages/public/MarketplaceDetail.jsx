import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import API from "../../api/axiosConfig";
import { useCart } from "../../context/CartContext";

function MarketplaceDetail() {
  const { type, id } = useParams();
  const { addToCart } = useCart();

  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const endpointMap = {
    horses: "/horses",
    equipment: "/equipment",
    trainers: "/trainers",
    vets: "/vets",
    supplies: "/supplies",
    medicines: "/medicines",
  };

  const cartAllowedTypes = ["horses", "equipment", "supplies", "medicines"];

  const canAddToCart = cartAllowedTypes.includes(type);

  const loadDetail = async () => {
    try {
      setIsLoading(true);
      setMessage("");

      const endpoint = endpointMap[type];

      if (!endpoint) {
        setMessage("Invalid marketplace category.");
        return;
      }

      const response = await API.get(`${endpoint}/${id}`);
      setItem(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load listing details."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [type, id]);

  const getTitle = () => {
    if (!item) return "";

    if (type === "horses") return item.title;
    if (type === "equipment") return item.name;
    if (type === "trainers") return item.name;
    if (type === "vets") return item.name;
    if (type === "supplies") return item.productName;
    if (type === "medicines") return item.name;

    return "Listing Detail";
  };

  const getCategory = () => {
    if (!item) return "";

    if (type === "horses") return item.discipline;
    if (type === "equipment") return item.category;
    if (type === "trainers") return item.specialization;
    if (type === "vets") return item.specialization;
    if (type === "supplies") return item.category;
    if (type === "medicines") return item.category;

    return "";
  };

  const getLocation = () => {
    if (!item) return "";

    return item.location || "Location not available";
  };

  const getRawPrice = () => {
    if (!item) return 0;

    if (item.price !== undefined && item.price !== null) {
      return Number(item.price);
    }

    return 0;
  };

  const getPrice = () => {
    if (!item) return "";

    if (type === "trainers") {
      return `${item.experienceYears} years experience`;
    }

    if (type === "vets") {
      return item.emergencyAvailable ? "Emergency Available" : "Contact Clinic";
    }

    if (item.price !== undefined && item.price !== null) {
      return `Rs. ${Number(item.price).toLocaleString()}`;
    }

    return "Contact for details";
  };

  const handleAddToCart = () => {
    if (!item || !canAddToCart) return;

    addToCart({
      id,
      type,
      title: getTitle(),
      category: getMainCategoryName(),
      subCategory: getCategory(),
      location: getLocation(),
      rawPrice: getRawPrice(),
      price: getPrice(),
      imageUrl: item.imageUrl || "",
    });

    setMessage(`${getTitle()} added to cart successfully.`);
  };

  const getMainCategoryName = () => {
    if (type === "horses") return "Horses";
    if (type === "equipment") return "Equipment";
    if (type === "trainers") return "Trainers";
    if (type === "vets") return "Vets";
    if (type === "supplies") return "Supplies";
    if (type === "medicines") return "Medicines";

    return "Marketplace";
  };

  const detailRows = () => {
    if (!item) return [];

    if (type === "horses") {
      return [
        ["Breed", item.breed],
        ["Age", `${item.age} years`],
        ["Gender", item.gender],
        ["Training Level", item.trainingLevel],
        ["Discipline", item.discipline],
        ["Location", item.location],
        ["Seller", item.seller?.name || "Unknown"],
        ["Seller Email", item.seller?.email || "Not available"],
      ];
    }

    if (type === "equipment") {
      return [
        ["Category", item.category],
        ["Condition", item.condition],
        ["Location", item.location],
        ["Seller", item.seller?.name || "Unknown"],
        ["Seller Email", item.seller?.email || "Not available"],
      ];
    }

    if (type === "trainers") {
      return [
        ["Specialization", item.specialization],
        ["Experience", `${item.experienceYears} years`],
        ["Availability", item.availability],
        ["Contact", item.contact],
        ["Location", item.location],
        ["Added By", item.user?.name || "Unknown"],
      ];
    }

    if (type === "vets") {
      return [
        ["Clinic", item.clinicName],
        ["Specialization", item.specialization],
        ["Availability", item.availability],
        ["Emergency", item.emergencyAvailable ? "Yes" : "No"],
        ["Contact", item.contact],
        ["Location", item.location],
        ["Added By", item.user?.name || "Unknown"],
      ];
    }

    if (type === "supplies") {
      return [
        ["Category", item.category],
        ["Vendor", item.vendorName],
        ["Quantity", item.quantity],
        ["Location", item.location],
        ["Added By", item.user?.name || "Unknown"],
      ];
    }

    if (type === "medicines") {
      return [
        ["Category", item.category],
        ["Usage", item.usage],
        ["Dosage Info", item.dosageInfo],
        ["Vendor", item.vendorName],
        ["Location", item.location],
        ["Added By", item.user?.name || "Unknown"],
      ];
    }

    return [];
  };

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-12">
        <Link
          to="/marketplace"
          className="inline-block rounded-xl border border-[#1F3D2B] px-5 py-3 font-bold text-[#1F3D2B]"
        >
          ← Back to Marketplace
        </Link>

        {isLoading ? (
          <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <p className="text-gray-600">Loading listing details...</p>
          </div>
        ) : message && !item ? (
          <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-[#1F3D2B]">{message}</h1>
          </div>
        ) : item ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="flex h-96 items-center justify-center bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={getTitle()}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-white">
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#F7F1E3]">
                      Sawar Bazar
                    </p>

                    <h2 className="mt-3 text-4xl font-bold">
                      {getCategory()}
                    </h2>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="rounded-2xl bg-[#F7F1E3] p-5">
                  <p className="text-sm font-bold uppercase tracking-widest text-[#7A4E2D]">
                    Listing Type
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-[#1F3D2B]">
                    {getMainCategoryName()}
                  </h3>

                  <p className="mt-2 text-gray-600">
                    {canAddToCart
                      ? "This item can be added to cart and checked out."
                      : "This is a service listing. Use the contact details shown on this page."}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
                {getMainCategoryName()} • {getCategory()}
              </p>

              <h1 className="mt-3 text-4xl font-bold text-[#1F3D2B] md:text-5xl">
                {getTitle()}
              </h1>

              <p className="mt-4 text-2xl font-bold text-[#7A4E2D]">
                {getPrice()}
              </p>

              <p className="mt-5 leading-8 text-gray-700">
                {item.description}
              </p>

              {message && (
                <div className="mt-5 rounded-2xl bg-[#F7F1E3] p-4 font-semibold text-[#1F3D2B]">
                  {message}
                </div>
              )}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {detailRows().map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-[#F7F1E3] p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                      {label}
                    </p>

                    <p className="mt-1 font-semibold text-[#1F3D2B]">
                      {value || "Not available"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {canAddToCart ? (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F3D2B] px-6 py-3 text-center font-bold text-white transition hover:bg-[#294f39]"
                  >
                    <FaShoppingCart />
                    Add to Cart
                  </button>
                ) : (
                  <div className="rounded-xl bg-[#F7F1E3] px-6 py-3 text-center font-bold text-[#1F3D2B]">
                    Service Listing
                  </div>
                )}

                <Link
                  to="/cart"
                  className="rounded-xl border border-[#1F3D2B] px-6 py-3 text-center font-bold text-[#1F3D2B] transition hover:bg-[#1F3D2B] hover:text-white"
                >
                  View Cart
                </Link>

                <Link
                  to="/marketplace"
                  className="rounded-xl border border-[#7A4E2D] px-6 py-3 text-center font-bold text-[#7A4E2D] transition hover:bg-[#7A4E2D] hover:text-white"
                >
                  Explore More Listings
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

export default MarketplaceDetail;