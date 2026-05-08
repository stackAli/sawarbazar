import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import vetService from "../../features/vets/vetService";

function Vets() {
  const fileInputRef = useRef(null);

  const [vets, setVets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [message, setMessage] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    specialization: "",
    availability: "",
    location: "",
    emergencyAvailable: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    clinicName: "",
    specialization: "General Checkup",
    location: "",
    contact: "",
    availability: "Available",
    emergencyAvailable: false,
    description: "",
    imageUrl: "",
  });

  const loadVets = async () => {
    try {
      setIsLoading(true);
      const data = await vetService.getVets(filters);
      setVets(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load vets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadVets();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadVets();
  };

  const clearFilters = async () => {
    const emptyFilters = {
      search: "",
      specialization: "",
      availability: "",
      location: "",
      emergencyAvailable: "",
    };

    setFilters(emptyFilters);

    try {
      setIsLoading(true);
      const data = await vetService.getVets(emptyFilters);
      setVets(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load vets");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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

      await vetService.createVet(formData);

      setFormData({
        name: "",
        clinicName: "",
        specialization: "General Checkup",
        location: "",
        contact: "",
        availability: "Available",
        emergencyAvailable: false,
        description: "",
        imageUrl: "",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setMessage("Veterinary profile created successfully");
      loadVets();
    } catch (error) {
      console.log("Create vet error:", error);

      setMessage(
        error.response?.data?.message || error.message || "Failed to create vet"
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this veterinary profile?"
    );

    if (!confirmDelete) return;

    try {
      await vetService.deleteVet(id);
      setMessage("Veterinary profile deleted successfully");
      loadVets();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete vet");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Veterinary Services
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
            Manage Veterinary Profiles
          </h1>

          <p className="mt-3 max-w-3xl text-gray-600">
            Add, search, filter, and delete equine veterinary profiles by
            clinic, specialization, location, emergency support, and
            availability.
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
            <h2 className="text-2xl font-bold text-[#1F3D2B]">Add New Vet</h2>

            <div className="mt-5 grid gap-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Veterinarian name"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <input
                name="clinicName"
                value={formData.clinicName}
                onChange={handleFormChange}
                placeholder="Clinic name"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <select
                name="specialization"
                value={formData.specialization}
                onChange={handleFormChange}
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
              >
                <option>Surgery</option>
                <option>Lameness</option>
                <option>Reproductive Care</option>
                <option>Dental Care</option>
                <option>Emergency Care</option>
                <option>General Checkup</option>
                <option>Vaccination</option>
                <option>Other</option>
              </select>

              <input
                name="location"
                value={formData.location}
                onChange={handleFormChange}
                placeholder="Location e.g. Lahore"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <input
                name="contact"
                value={formData.contact}
                onChange={handleFormChange}
                placeholder="Contact number"
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                required
              />

              <select
                name="availability"
                value={formData.availability}
                onChange={handleFormChange}
                className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
              >
                <option>Available</option>
                <option>Busy</option>
                <option>Part-time</option>
                <option>Emergency Only</option>
                <option>Not Available</option>
              </select>

              <label className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold text-[#1F3D2B]">
                <input
                  type="checkbox"
                  name="emergencyAvailable"
                  checked={formData.emergencyAvailable}
                  onChange={handleFormChange}
                />
                Emergency service available
              </label>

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
                        alt="Selected vet"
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
                      Upload Vet Image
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
                {isCreating ? "Creating..." : "Create Veterinary Profile"}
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
                  name="specialization"
                  value={filters.specialization}
                  onChange={handleFilterChange}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                >
                  <option value="">All Specializations</option>
                  <option>Surgery</option>
                  <option>Lameness</option>
                  <option>Reproductive Care</option>
                  <option>Dental Care</option>
                  <option>Emergency Care</option>
                  <option>General Checkup</option>
                  <option>Vaccination</option>
                  <option>Other</option>
                </select>

                <select
                  name="availability"
                  value={filters.availability}
                  onChange={handleFilterChange}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                >
                  <option value="">All Availability</option>
                  <option>Available</option>
                  <option>Busy</option>
                  <option>Part-time</option>
                  <option>Emergency Only</option>
                  <option>Not Available</option>
                </select>

                <input
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="Location"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                />

                <select
                  name="emergencyAvailable"
                  value={filters.emergencyAvailable}
                  onChange={handleFilterChange}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                >
                  <option value="">Emergency: Any</option>
                  <option value="true">Emergency Available</option>
                </select>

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
                  Veterinary Profiles
                </h2>

                <p className="text-sm font-semibold text-gray-500">
                  {vets.length} found
                </p>
              </div>

              {isLoading ? (
                <p className="mt-6 text-gray-600">Loading vets...</p>
              ) : vets.length === 0 ? (
                <p className="mt-6 text-gray-600">
                  No vet profiles found. Add your first veterinary profile.
                </p>
              ) : (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {vets.map((vet) => (
                    <div
                      key={vet._id}
                      className="overflow-hidden rounded-2xl border bg-white"
                    >
                      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]">
                        {vet.imageUrl ? (
                          <img
                            src={vet.imageUrl}
                            alt={vet.name}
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
                          {vet.specialization}
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-[#1F3D2B]">
                          {vet.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                          Clinic: {vet.clinicName}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                          {vet.location} • {vet.availability}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                          Contact: {vet.contact}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-[#7A4E2D]">
                          {vet.emergencyAvailable
                            ? "Emergency Available"
                            : "No Emergency Service"}
                        </p>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                          {vet.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <p className="text-xs text-gray-500">
                            Added by: {vet.user?.name || "Unknown"}
                          </p>

                          <button
                            onClick={() => handleDelete(vet._id)}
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

export default Vets;