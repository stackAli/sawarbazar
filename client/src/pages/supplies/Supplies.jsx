import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import supplyService from "../../features/supplies/supplyService";

function Supplies() {
  const fileInputRef = useRef(null);

  const [supplies, setSupplies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [message, setMessage] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    location: "",
    minPrice: "",
    maxPrice: "",
  });

  const [formData, setFormData] = useState({
    productName: "",
    category: "Hay",
    vendorName: "",
    quantity: "",
    price: "",
    location: "",
    description: "",
    imageUrl: "",
  });

  const categories = [
    "Hay",
    "Grains",
    "Barley",
    "Oats",
    "Corn Mix",
    "Salt Lick",
    "Supplement",
    "Bedding Material",
    "Straw",
    "Sawdust",
    "Other",
  ];

  const loadSupplies = async () => {
    try {
      setIsLoading(true);
      const data = await supplyService.getSupplies(filters);
      setSupplies(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load supplies");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSupplies();
  }, []);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadSupplies();
  };

  const clearFilters = async () => {
    const emptyFilters = {
      search: "",
      category: "",
      location: "",
      minPrice: "",
      maxPrice: "",
    };

    setFilters(emptyFilters);

    try {
      setIsLoading(true);
      const data = await supplyService.getSupplies(emptyFilters);
      setSupplies(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load supplies");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      return;
    }

    const maxSize = 1024 * 1024 * 2;

    if (file.size > maxSize) {
      setMessage("Image is too large. Please select an image under 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        imageUrl: reader.result,
      }));

      setMessage("Image selected successfully.");
    };

    reader.readAsDataURL(file);
  };

  const removeSelectedImage = () => {
    setFormData((prev) => ({
      ...prev,
      imageUrl: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setIsCreating(true);
      setMessage("");

      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      await supplyService.createSupply(payload);

      setFormData({
        productName: "",
        category: "Hay",
        vendorName: "",
        quantity: "",
        price: "",
        location: "",
        description: "",
        imageUrl: "",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setMessage("Supply listing created successfully");
      loadSupplies();
    } catch (error) {
      console.log("Create supply error:", error);

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to create supply"
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this supply listing?"
    );

    if (!confirmDelete) return;

    try {
      await supplyService.deleteSupply(id);
      setMessage("Supply listing deleted successfully");
      loadSupplies();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete supply");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Feed & Supplies
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
            Manage Feed & Supply Listings
          </h1>

          <p className="mt-3 max-w-3xl text-gray-600">
            Add, search, filter, and delete feed, grains, hay, supplements, salt
            licks, bedding materials, and daily horse care supplies.
          </p>
        </div>

        {message && (
          <div className="rounded-2xl bg-white p-4 font-medium text-[#1F3D2B] shadow-sm">
            {message}
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <form
            onSubmit={handleCreate}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-[#1F3D2B]">
              Add New Supply
            </h2>

            <div className="mt-5 grid gap-4">
              <input
                name="productName"
                value={formData.productName}
                onChange={handleFormChange}
                placeholder="Product name"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleFormChange}
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <input
                name="vendorName"
                value={formData.vendorName}
                onChange={handleFormChange}
                placeholder="Vendor name"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <input
                name="quantity"
                value={formData.quantity}
                onChange={handleFormChange}
                placeholder="Quantity e.g. 50 kg bundle"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleFormChange}
                placeholder="Price"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <input
                name="location"
                value={formData.location}
                onChange={handleFormChange}
                placeholder="Location e.g. Lahore"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              {/* Hidden actual file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {/* Image upload UI */}
              <div className="rounded-2xl border border-dashed border-[#7A4E2D]/50 bg-[#F7F1E3] p-4">
                {formData.imageUrl ? (
                  <div>
                    <div className="overflow-hidden rounded-xl bg-white">
                      <img
                        src={formData.imageUrl}
                        alt="Selected supply"
                        className="h-44 w-full object-cover"
                      />
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleImageButtonClick}
                        className="rounded-xl bg-[#1F3D2B] px-4 py-3 text-sm font-bold text-white"
                      >
                        Change Image
                      </button>

                      <button
                        type="button"
                        onClick={removeSelectedImage}
                        className="rounded-xl border border-red-500 px-4 py-3 text-sm font-bold text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleImageButtonClick}
                    className="flex w-full flex-col items-center justify-center rounded-xl bg-white px-4 py-6 text-center transition hover:bg-[#fffaf0]"
                  >
                    <span className="text-3xl">📷</span>
                    <span className="mt-2 font-bold text-[#1F3D2B]">
                      Upload Supply Image
                    </span>
                    <span className="mt-1 text-sm text-gray-500">
                      Choose image from your computer
                    </span>
                  </button>
                )}
              </div>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                placeholder="Description"
                rows="4"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <button
                type="submit"
                disabled={isCreating}
                className="rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white disabled:opacity-60"
              >
                {isCreating ? "Creating..." : "Create Supply Listing"}
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <form
              onSubmit={handleSearch}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#1F3D2B]">
                Search & Filter
              </h2>

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <input
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                />

                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                >
                  <option value="">All Categories</option>
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <input
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="Location"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                />

                <input
                  name="minPrice"
                  type="number"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="Min price"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                />

                <input
                  name="maxPrice"
                  type="number"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="Max price"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                />

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#7A4E2D] px-5 py-3 font-bold text-white"
                  >
                    Search
                  </button>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex-1 rounded-xl border border-[#7A4E2D] px-5 py-3 font-bold text-[#7A4E2D]"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1F3D2B]">
                  Supply Listings
                </h2>

                <p className="text-sm font-semibold text-gray-500">
                  {supplies.length} found
                </p>
              </div>

              {isLoading ? (
                <p className="mt-6 text-gray-600">Loading supplies...</p>
              ) : supplies.length === 0 ? (
                <p className="mt-6 text-gray-600">
                  No supplies found. Add your first supply listing.
                </p>
              ) : (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {supplies.map((item) => (
                    <div
                      key={item._id}
                      className="overflow-hidden rounded-2xl border bg-white"
                    >
                      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <p className="text-lg font-bold text-white">
                            Sawar Bazar
                          </p>
                        )}
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                          {item.category}
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-[#1F3D2B]">
                          {item.productName}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                          Vendor: {item.vendorName}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                          Quantity: {item.quantity}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                          Location: {item.location}
                        </p>

                        <p className="mt-3 text-lg font-bold text-[#7A4E2D]">
                          Rs. {Number(item.price).toLocaleString()}
                        </p>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                          {item.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <p className="text-xs text-gray-500">
                            Added by: {item.user?.name || "Unknown"}
                          </p>

                          <button
                            onClick={() => handleDelete(item._id)}
                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Supplies;