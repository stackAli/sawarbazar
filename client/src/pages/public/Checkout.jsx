import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import { useCart } from "../../context/CartContext";
import orderService from "../../features/orders/orderService";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "Cash on Delivery",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Your cart is empty");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");

      const orderItems = cartItems.map((item) => ({
        itemId: item.id,
        itemType: item.type,
        title: item.title,
        category: item.category,
        price: Number(item.rawPrice || 0),
        quantity: item.quantity,
      }));

      await orderService.createOrder({
        items: orderItems,
        ...formData,
        totalAmount: cartTotal,
      });

      clearCart();
      alert("Order placed successfully");
      navigate("/marketplace");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to place order. Please login first."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-12">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Checkout
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
            Complete Your Order
          </h1>

          <p className="mt-3 text-gray-600">
            Enter your contact and delivery details to place your order.
          </p>
        </div>

        {message && (
          <div className="mt-6 rounded-2xl bg-white p-4 font-medium text-[#7A4E2D] shadow-sm">
            {message}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-[#1F3D2B]">
              Your cart is empty
            </h2>

            <Link
              to="/marketplace"
              className="mt-6 inline-block rounded-xl bg-[#1F3D2B] px-6 py-3 font-bold text-white"
            >
              Go to Marketplace
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
            <form
              onSubmit={handleCheckout}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#1F3D2B]">
                Delivery Details
              </h2>

              <div className="mt-5 grid gap-4">
                <input
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                  required
                />

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                  required
                />

                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                  required
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Full address"
                  rows="4"
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                  required
                />

                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
                >
                  <option>Cash on Delivery</option>
                  <option>Bank Transfer</option>
                </select>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-[#1F3D2B] px-5 py-3 font-bold text-white disabled:opacity-60"
                >
                  {isSubmitting ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </form>

            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1F3D2B]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="border-b pb-3"
                  >
                    <p className="font-bold text-[#1F3D2B]">{item.title}</p>
                    <p className="text-sm text-gray-500">
                      Qty {item.quantity} × Rs.{" "}
                      {Number(item.rawPrice).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-between border-t pt-4">
                <span className="font-bold text-[#1F3D2B]">Total</span>
                <span className="text-xl font-bold text-[#7A4E2D]">
                  Rs. {Number(cartTotal).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Checkout;