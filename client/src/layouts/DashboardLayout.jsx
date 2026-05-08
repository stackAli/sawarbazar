import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function DashboardLayout({ children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Horse Marketplace", path: "/horses" },
    { name: "Equipment Store", path: "/equipment" },
    { name: "Trainers", path: "/trainers" },
    { name: "Feed & Supplies", path: "/supplies" },
    { name: "Medicines", path: "/medicines" },
    { name: "Veterinary Services", path: "/vets" },
    { name: "Notifications", path: "/notifications" },
    { name: "Profile", path: "/profile" },
  ];

const adminLinks = [
  { name: "Admin", path: "/admin" },
  { name: "All Orders", path: "/admin/orders" },
];

  const visibleLinks =
    user?.role === "admin" ? [...links, ...adminLinks] : links;

  const navClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-[#C89B3C] text-white"
        : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;

  const SidebarContent = () => (
    <>
      <div className="border-b border-white/10 p-6">
        <Link to="/" className="block">
          <h1 className="text-2xl font-bold">Sawar Bazar</h1>
          <p className="mt-1 text-sm text-white/70">
            Equestrian Marketplace
          </p>
        </Link>
      </div>

      <nav className="space-y-2 p-4">
        {visibleLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setMobileSidebarOpen(false)}
            className={navClass}
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden min-h-screen w-72 bg-[#1F3D2B] text-white lg:block">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute inset-0 bg-black/40"
              aria-label="Close menu overlay"
            />

            <aside className="relative min-h-screen w-72 bg-[#1F3D2B] text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div>
                  <h1 className="text-xl font-bold">Sawar Bazar</h1>
                  <p className="text-xs text-white/70">Dashboard Menu</p>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold"
                >
                  Close
                </button>
              </div>

              <nav className="space-y-2 p-4">
                {visibleLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={navClass}
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
            </aside>
          </div>
        )}

        <div className="min-h-screen flex-1">
          <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-white px-4 py-4 shadow-sm md:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="rounded-xl border border-[#1F3D2B] px-3 py-2 text-sm font-bold text-[#1F3D2B] lg:hidden"
              >
                Menu
              </button>

              <div>
                <h2 className="text-lg font-bold text-[#1F3D2B] md:text-xl">
                  Dashboard
                </h2>
                <p className="hidden text-sm text-gray-500 sm:block">
                  Manage your Sawar Bazar activity
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
              <Link
                to="/"
                className="hidden rounded-xl border border-[#1F3D2B] px-4 py-2 text-sm font-semibold text-[#1F3D2B] transition hover:bg-[#1F3D2B] hover:text-white md:inline-block"
              >
                Public Site
              </Link>

              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>

              <Link
                to="/profile"
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#F7F1E3] font-bold text-[#1F3D2B]"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user?.name?.charAt(0)?.toUpperCase() || "U"
                )}
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-[#7A4E2D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5f3d24]"
              >
                Logout
              </button>
            </div>
          </header>

          <main className="p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;