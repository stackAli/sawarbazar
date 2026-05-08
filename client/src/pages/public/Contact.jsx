import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";

function Contact() {
  return (
    <div className="bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
            Contact
          </p>

          <h1 className="mt-3 text-5xl font-bold text-[#1F3D2B]">
            Get in touch with Sawar Bazar
          </h1>

          <p className="mt-5 leading-8 text-gray-700">
            Have a question about listings, trainers, vets, supplies, or
            marketplace access? Contact the Sawar Bazar team.
          </p>
        </div>

        <form className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="grid gap-5">
            <input
              type="text"
              placeholder="Your name"
              className="rounded-2xl border px-5 py-4 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
            />

            <input
              type="email"
              placeholder="Email address"
              className="rounded-2xl border px-5 py-4 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
            />

            <textarea
              placeholder="Your message"
              rows="5"
              className="rounded-2xl border px-5 py-4 outline-none focus:ring-2 focus:ring-[#1F3D2B]"
            />

            <button
              type="button"
              className="rounded-full bg-[#1F3D2B] px-7 py-4 font-semibold text-white"
            >
              Send Message
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;