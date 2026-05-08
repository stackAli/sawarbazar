import { Link } from "react-router-dom";
import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";
import { useCart } from "../../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-12">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Shopping Cart
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#1F3D2B]">
            Your Cart
          </h1>

          <p className="mt-3 text-gray-600">
            Review your selected marketplace items before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-[#1F3D2B]">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-600">
              Add horses, equipment, supplies, or medicines from the marketplace.
            </p>

            <Link
              to="/marketplace"
              className="mt-6 inline-block rounded-xl bg-[#1F3D2B] px-6 py-3 font-bold text-white"
            >
              Explore Marketplace
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.type}-${item.id}`}
                  className="rounded-3xl bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#7A4E2D]">
                        {item.category} • {item.subCategory}
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-[#1F3D2B]">
                        {item.title}
                      </h2>

                      <p className="mt-1 text-gray-600">{item.location}</p>

                      <p className="mt-2 font-bold text-[#7A4E2D]">
                        Rs. {Number(item.rawPrice).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.id, item.type)}
                        className="h-10 w-10 rounded-xl border font-bold"
                      >
                        -
                      </button>

                      <span className="font-bold text-[#1F3D2B]">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id, item.type)}
                        className="h-10 w-10 rounded-xl border font-bold"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id, item.type)}
                        className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="rounded-xl border border-red-600 px-5 py-3 font-bold text-red-600"
              >
                Clear Cart
              </button>
            </div>

            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1F3D2B]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items</span>
                  <span className="font-bold">{cartItems.length}</span>
                </div>

                <div className="flex justify-between border-t pt-3">
                  <span className="text-gray-600">Total</span>
                  <span className="text-xl font-bold text-[#7A4E2D]">
                    Rs. {Number(cartTotal).toLocaleString()}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 block rounded-xl bg-[#1F3D2B] px-5 py-3 text-center font-bold text-white"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;