import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import API from "../../api/axiosConfig";

function PublicNavbar() {
  const { user } = useSelector((state) => state.auth);
  const { cartCount } = useCart();

  const [searchText, setSearchText] = useState("");
  const [allItems, setAllItems] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const whatsappNumber = "923001234567";
  const whatsappMessage = "Hello SawarBazar, I have a quick query.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/marketplace" },
    { name: "Contact Us", path: "/contact" },
  ];

  const loadNavbarSearchData = async () => {
    try {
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
      }));

      const equipment = equipmentResponse.data.map((item) => ({
        id: item._id,
        type: "equipment",
        title: item.name,
        category: "Equipment",
        subCategory: item.category,
        location: item.location,
      }));

      const trainers = trainersResponse.data.map((item) => ({
        id: item._id,
        type: "trainers",
        title: item.name,
        category: "Trainers",
        subCategory: item.specialization,
        location: item.location,
      }));

      const vets = vetsResponse.data.map((item) => ({
        id: item._id,
        type: "vets",
        title: item.name,
        category: "Vets",
        subCategory: item.specialization,
        location: item.location,
      }));

      const supplies = suppliesResponse.data.map((item) => ({
        id: item._id,
        type: "supplies",
        title: item.productName,
        category: "Supplies",
        subCategory: item.category,
        location: item.location,
      }));

      const medicines = medicinesResponse.data.map((item) => ({
        id: item._id,
        type: "medicines",
        title: item.name,
        category: "Medicines",
        subCategory: item.category,
        location: item.location,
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
    } catch (error) {
      console.log("Navbar search data failed to load", error);
    }
  };

  useEffect(() => {
    loadNavbarSearchData();
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (value.trim() === "") {
      setSuggestions([]);
      setShowSuggestions(false);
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
  };

  const handleSuggestionClick = () => {
    setSearchText("");
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-sm font-semibold transition duration-300
     after:absolute after:left-0 after:bottom-0 after:h-[2px]
     after:bg-[#7A4E2D] after:transition-all after:duration-300
     ${
       isActive
         ? "text-[#7A4E2D] after:w-full"
         : "text-[#1F3D2B] after:w-0 hover:text-[#7A4E2D] hover:after:w-full"
     }`;

  return (
    <header className="sticky top-0 z-[9999] border-b border-[#eadfc8] bg-[#F7F1E3]/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-3">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/logo.png"
            alt="SawarBazar Logo"
            className="h-14 w-auto max-w-[150px] object-contain"
          />
        </Link>

        {/* Search Bar */}
        <div className="relative z-[9999] w-full max-w-md">
          <div className="flex items-center rounded-full border border-[#d8c7a5] bg-white px-4 py-2 shadow-sm">
            <FaSearch className="mr-3 text-[#7A4E2D]" />

            <input
              type="text"
              value={searchText}
              onChange={handleSearchChange}
              onFocus={() => {
                if (searchText.trim() !== "") {
                  setShowSuggestions(true);
                }
              }}
              placeholder="Search horses, equipment, trainers..."
              className="w-full bg-transparent text-sm text-[#1F3D2B] outline-none placeholder:text-[#8a7b68]"
            />
          </div>

          {/* Suggestions */}
          {showSuggestions && searchText.trim() !== "" && (
            <div className="absolute left-0 right-0 top-[115%] z-[99999] max-h-80 overflow-y-auto rounded-2xl border border-[#eadfc8] bg-white shadow-2xl">
              {suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <Link
                    key={`${item.type}-${item.id}`}
                    to={`/marketplace/${item.type}/${item.id}`}
                    onClick={handleSuggestionClick}
                    className="block border-b border-[#f0e6d2] px-4 py-3 text-left transition hover:bg-[#F7F1E3]"
                  >
                    <p className="text-sm font-bold text-[#1F3D2B]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs font-semibold text-[#7A4E2D]">
                      {item.category}
                      {item.subCategory ? ` • ${item.subCategory}` : ""}
                      {item.location ? ` • ${item.location}` : ""}
                    </p>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-3 text-sm font-semibold text-[#7A4E2D]">
                  No listings found
                </p>
              )}
            </div>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex shrink-0 items-center gap-6">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Buttons */}
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Link
            to="/cart"
            className="relative flex items-center justify-center rounded-full border border-[#1F3D2B] p-3 text-[#1F3D2B] transition hover:bg-[#1F3D2B] hover:text-white"
            title="Cart"
          >
            <FaShoppingCart className="text-lg" />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#7A4E2D] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user?.role === "admin" ? (
            <Link
              to="/dashboard"
              className="whitespace-nowrap rounded-full bg-[#1F3D2B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#294f39]"
            >
              Dashboard
            </Link>
          ) : user ? (
            <Link
              to="/profile"
              className="whitespace-nowrap rounded-full bg-[#1F3D2B] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#294f39]"
            >
              My Profile
            </Link>
          ) : (
            <Link
              to="/login"
              className="whitespace-nowrap rounded-full border border-[#1F3D2B] px-4 py-2 text-sm font-bold text-[#1F3D2B] transition hover:bg-[#1F3D2B] hover:text-white"
            >
              Login
            </Link>
          )}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#1da851]"
          >
            Quick Query
          </a>
        </div>
      </div>
    </header>
  );
}

export default PublicNavbar;