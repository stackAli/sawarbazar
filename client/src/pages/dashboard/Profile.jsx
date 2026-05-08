import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "../../layouts/DashboardLayout";
import userService from "../../features/user/userService";
import { setUser } from "../../features/auth/authSlice";

function Profile() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    avatar: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState("");

  const loadProfile = async () => {
    try {
      setIsLoading(true);

      const data = await userService.getProfile();

      setFormData({
        name: data.name || "",
        email: data.email || "",
        avatar: data.avatar || "",
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load profile");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        avatar: user.avatar || "",
      });
    }

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setIsUpdating(true);
      setMessage("");

      const updatedUser = await userService.updateProfile(formData);

      dispatch(setUser(updatedUser));

      setMessage("Profile updated successfully");
    } catch (error) {
      setMessage(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to update profile"
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Profile Management
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
            Manage Your Profile
          </h1>

          <p className="mt-3 max-w-3xl text-gray-600">
            Update your name, email, and profile avatar. These details are saved
            in MongoDB and displayed across your dashboard.
          </p>
        </div>

        {message && (
          <div className="rounded-2xl bg-white p-4 font-medium text-[#1F3D2B] shadow-sm">
            {message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-[#F7F1E3] text-5xl font-bold text-[#1F3D2B]">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt={formData.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                formData.name?.charAt(0)?.toUpperCase() || "U"
              )}
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#1F3D2B]">
              {formData.name || "User"}
            </h2>

            <p className="mt-1 text-gray-600">{formData.email}</p>

            <div className="mt-6 rounded-2xl bg-[#F7F1E3] p-4 text-left">
              <p className="text-sm font-semibold text-[#7A4E2D]">
                Account Role
              </p>
              <p className="mt-1 font-bold text-[#1F3D2B]">
                {user?.role || "user"}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleUpdate}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-[#1F3D2B]">
              Update Details
            </h2>

            {isLoading ? (
              <p className="mt-5 text-gray-600">Loading profile...</p>
            ) : (
              <div className="mt-5 grid gap-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Avatar Image URL
                  </label>

                  <input
                    name="avatar"
                    value={formData.avatar}
                    onChange={handleChange}
                    placeholder="Paste image URL"
                    className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    You can paste an online image URL. Leave empty to use your
                    name initial.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="mt-3 rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white disabled:opacity-60"
                >
                  {isUpdating ? "Updating..." : "Update Profile"}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;