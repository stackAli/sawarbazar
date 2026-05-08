import DashboardLayout from "../../layouts/DashboardLayout";

function Notifications() {
  return (
    <DashboardLayout>
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-[#1F3D2B]">Notifications</h1>
        <p className="mt-2 text-gray-600">
          Database-backed user notifications will be built here.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default Notifications;