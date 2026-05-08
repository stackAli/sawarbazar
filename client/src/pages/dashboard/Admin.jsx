import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import adminService from "../../features/admin/adminService";

function Admin() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadStats = async () => {
    try {
      setIsLoading(true);
      setMessage("");

      const data = await adminService.getAdminStats();
      setStats(data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load admin dashboard"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      description: "Registered platform users",
    },
    {
      title: "Total Listings",
      value: stats?.totalListings || 0,
      description: "All marketplace and directory entries",
    },
    {
      title: "Horse Listings",
      value: stats?.modules?.horses || 0,
      description: "Horse marketplace records",
    },
    {
      title: "Equipment Items",
      value: stats?.modules?.equipment || 0,
      description: "Tack and equipment listings",
    },
    {
      title: "Trainer Profiles",
      value: stats?.modules?.trainers || 0,
      description: "Professional trainer records",
    },
    {
      title: "Veterinary Profiles",
      value: stats?.modules?.vets || 0,
      description: "Equine vet service records",
    },
    {
      title: "Supply Listings",
      value: stats?.modules?.supplies || 0,
      description: "Feed and care supplies",
    },
    {
      title: "Medicine Listings",
      value: stats?.modules?.medicines || 0,
      description: "Equine medicine records",
    },
  ];

  const moduleBars = [
    { name: "Horses", value: stats?.modules?.horses || 0 },
    { name: "Equipment", value: stats?.modules?.equipment || 0 },
    { name: "Trainers", value: stats?.modules?.trainers || 0 },
    { name: "Vets", value: stats?.modules?.vets || 0 },
    { name: "Supplies", value: stats?.modules?.supplies || 0 },
    { name: "Medicines", value: stats?.modules?.medicines || 0 },
  ];

  const maxValue = Math.max(...moduleBars.map((item) => item.value), 1);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Admin Analytics
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 max-w-3xl text-gray-600">
            View live platform statistics from MongoDB including users,
            listings, module totals, and recent activity across Sawar Bazar.
          </p>

          <button
            onClick={loadStats}
            className="mt-5 rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white"
          >
            Refresh Stats
          </button>
        </div>

        {message && (
          <div className="rounded-2xl bg-white p-4 font-medium text-[#1F3D2B] shadow-sm">
            {message}
          </div>
        )}

        {isLoading ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-gray-600">Loading admin dashboard...</p>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-3xl bg-white p-6 shadow-sm"
                >
                  <p className="text-sm font-semibold text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
                    {card.value}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-[#1F3D2B]">
                  Module Distribution
                </h2>

                <p className="mt-2 text-gray-600">
                  Visual overview of how many records exist in each major module.
                </p>

                <div className="mt-8 space-y-5">
                  {moduleBars.map((item) => (
                    <div key={item.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <p className="font-semibold text-[#1F3D2B]">
                          {item.name}
                        </p>

                        <p className="text-sm font-bold text-[#7A4E2D]">
                          {item.value}
                        </p>
                      </div>

                      <div className="h-4 overflow-hidden rounded-full bg-[#F7F1E3]">
                        <div
                          className="h-full rounded-full bg-[#1F3D2B]"
                          style={{
                            width: `${(item.value / maxValue) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-[#1F3D2B]">
                  Recent Activity
                </h2>

                <p className="mt-2 text-gray-600">
                  Latest records created across the platform.
                </p>

                <div className="mt-6 space-y-4">
                  {stats?.recentActivity?.length > 0 ? (
                    stats.recentActivity.map((activity, index) => (
                      <div
                        key={`${activity.type}-${activity.title}-${index}`}
                        className="rounded-2xl border p-4"
                      >
                        <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                          {activity.type}
                        </p>

                        <h3 className="mt-1 font-bold text-[#1F3D2B]">
                          {activity.title}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {new Date(activity.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600">No recent activity found.</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Admin;