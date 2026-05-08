import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import adminService from "../../features/admin/adminService";

function Dashboard() {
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
        error.response?.data?.message || "Failed to load dashboard data"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const modules = [
    {
      title: "Horse Marketplace",
      count: stats?.modules?.horses || 0,
      description: "Manage horse listings, breed, discipline, price, and seller details.",
      path: "/horses",
    },
    {
      title: "Equipment Store",
      count: stats?.modules?.equipment || 0,
      description: "Manage saddles, bridles, tack, grooming tools, and riding gear.",
      path: "/equipment",
    },
    {
      title: "Trainer Directory",
      count: stats?.modules?.trainers || 0,
      description: "Manage trainers by specialization, experience, location, and availability.",
      path: "/trainers",
    },
    {
      title: "Veterinary Services",
      count: stats?.modules?.vets || 0,
      description: "Manage vets, clinics, emergency support, and contact details.",
      path: "/vets",
    },
    {
      title: "Feed & Supplies",
      count: stats?.modules?.supplies || 0,
      description: "Manage hay, grains, supplements, bedding, and daily care supplies.",
      path: "/supplies",
    },
    {
      title: "Medicine Directory",
      count: stats?.modules?.medicines || 0,
      description: "Manage dewormers, antibiotics, vitamins, pain relief, and treatments.",
      path: "/medicines",
    },
  ];

  const quickActions = [
    {
      title: "Admin Analytics",
      description: "Open full analytics dashboard with module distribution and recent activity.",
      path: "/admin",
    },
    {
      title: "Notifications",
      description: "View and manage database-backed platform notifications.",
      path: "/notifications",
    },
    {
      title: "Profile",
      description: "Update admin name, email, and avatar.",
      path: "/profile",
    },
    {
      title: "Public Site",
      description: "Open the customer-facing Sawar Bazar website.",
      path: "/",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="rounded-3xl bg-[#1F3D2B] p-6 text-white shadow-sm md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C89B3C]">
            Admin Control Center
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Manage Sawar Bazar
          </h1>

          <p className="mt-4 max-w-3xl leading-8 text-white/75">
            This dashboard connects all admin components: marketplace listings,
            trainers, vets, supplies, medicines, notifications, profile settings,
            and analytics.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/admin"
              className="rounded-xl bg-[#C89B3C] px-5 py-3 font-bold text-white"
            >
              View Analytics
            </Link>

            <Link
              to="/notifications"
              className="rounded-xl border border-white/30 px-5 py-3 font-bold text-white"
            >
              View Notifications
            </Link>
          </div>
        </section>

        {message && (
          <div className="rounded-2xl bg-white p-4 font-medium text-[#7A4E2D] shadow-sm">
            {message}
          </div>
        )}

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Total Users</p>
            <h2 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
              {isLoading ? "..." : stats?.totalUsers || 0}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Total Listings</p>
            <h2 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
              {isLoading ? "..." : stats?.totalListings || 0}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Database</p>
            <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
              MongoDB
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Status</p>
            <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
              Live
            </h2>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
                Connected Modules
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
                Manage Platform Sections
              </h2>

              <p className="mt-2 max-w-3xl text-gray-600">
                Each card opens the actual CRUD page for that module.
              </p>
            </div>

            <button
              onClick={loadStats}
              className="rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white"
            >
              Refresh Counts
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <Link
                key={module.title}
                to={module.path}
                className="group rounded-3xl border bg-[#F7F1E3] p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-[#7A4E2D]">
                      {module.title}
                    </p>

                    <h3 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
                      {module.count}
                    </h3>
                  </div>

                  <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1F3D2B]">
                    Open
                  </span>
                </div>

                <p className="mt-4 min-h-20 text-sm leading-6 text-gray-600">
                  {module.description}
                </p>

                <p className="mt-5 font-bold text-[#7A4E2D] group-hover:text-[#1F3D2B]">
                  Manage →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
              Quick Actions
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
              Admin Shortcuts
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {quickActions.map((action) => (
                <Link
                  key={action.title}
                  to={action.path}
                  className="rounded-2xl border p-5 transition hover:bg-[#F7F1E3]"
                >
                  <h3 className="font-bold text-[#1F3D2B]">{action.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {action.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
              Recent Activity
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
              Latest Records
            </h2>

            <div className="mt-6 space-y-4">
              {stats?.recentActivity?.length > 0 ? (
                stats.recentActivity.slice(0, 6).map((activity, index) => (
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
                <p className="text-gray-600">
                  No recent activity found yet.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;