import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import orderService from "../../features/orders/orderService";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setMessage("");

      const data = await orderService.getAllOrders();

      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.log("Orders error:", error);

      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to load orders"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Orders Management
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F3D2B] md:text-4xl">
            All Customer Orders
          </h1>

          <p className="mt-3 max-w-3xl text-gray-600">
            View all checkout orders placed from the public marketplace.
          </p>

          <button
            type="button"
            onClick={loadOrders}
            className="mt-5 rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white"
          >
            Refresh Orders
          </button>
        </div>

        {message && (
          <div className="rounded-2xl bg-white p-4 font-medium text-[#7A4E2D] shadow-sm">
            {message}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Total Orders</p>
            <h2 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Total Value</p>
            <h2 className="mt-3 text-3xl font-bold text-[#7A4E2D]">
              Rs. {Number(totalRevenue).toLocaleString()}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Status</p>
            <h2 className="mt-3 text-3xl font-bold text-[#1F3D2B]">
              Active
            </h2>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1F3D2B]">Order List</h2>

          {isLoading ? (
            <p className="mt-6 text-gray-600">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="mt-6 text-gray-600">
              No orders found yet. Orders will appear here after checkout.
            </p>
          ) : (
            <div className="mt-6 space-y-5">
              {orders.map((order) => (
                <div key={order._id} className="rounded-2xl border p-5">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Order ID
                      </p>

                      <h3 className="mt-1 break-all text-lg font-bold text-[#1F3D2B]">
                        {order._id}
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Placed on:{" "}
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString()
                          : "Date not available"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F7F1E3] px-4 py-3 text-center">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Status
                      </p>

                      <p className="mt-1 font-bold text-[#1F3D2B]">
                        {order.status || "Pending"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl bg-[#F7F1E3] p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Customer
                      </p>
                      <p className="mt-1 font-semibold text-[#1F3D2B]">
                        {order.customerName || "Not available"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F7F1E3] p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Phone
                      </p>
                      <p className="mt-1 font-semibold text-[#1F3D2B]">
                        {order.phone || "Not available"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F7F1E3] p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        City
                      </p>
                      <p className="mt-1 font-semibold text-[#1F3D2B]">
                        {order.city || "Not available"}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F7F1E3] p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Total
                      </p>
                      <p className="mt-1 font-bold text-[#7A4E2D]">
                        Rs. {Number(order.totalAmount || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-[#F7F1E3] p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                      Address
                    </p>
                    <p className="mt-1 text-[#1F3D2B]">
                      {order.address || "Not available"}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="text-sm font-bold text-[#1F3D2B]">
                      Ordered Items
                    </p>

                    <div className="mt-3 space-y-3">
                      {order.items && order.items.length > 0 ? (
                        order.items.map((item, index) => (
                          <div
                            key={`${item.itemId || index}-${index}`}
                            className="flex flex-col justify-between gap-2 rounded-xl border p-4 md:flex-row md:items-center"
                          >
                            <div>
                              <p className="font-bold text-[#1F3D2B]">
                                {item.title || "Untitled item"}
                              </p>
                              <p className="text-sm text-gray-500">
                                {item.category || "Category"} •{" "}
                                {item.itemType || "Item"}
                              </p>
                            </div>

                            <div className="text-left md:text-right">
                              <p className="font-bold text-[#7A4E2D]">
                                Rs. {Number(item.price || 0).toLocaleString()}
                              </p>
                              <p className="text-sm text-gray-500">
                                Quantity: {item.quantity || 1}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-600">
                          No items found in this order.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                      Payment Method
                    </p>
                    <p className="mt-1 font-semibold text-[#1F3D2B]">
                      {order.paymentMethod || "Not available"}
                    </p>
                  </div>

                  {order.user && (
                    <div className="mt-5 rounded-xl border p-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        Account
                      </p>
                      <p className="mt-1 font-semibold text-[#1F3D2B]">
                        {order.user.name || "User"} —{" "}
                        {order.user.email || "No email"}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminOrders;