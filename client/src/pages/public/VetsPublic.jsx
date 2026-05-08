import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";

function VetsPublic() {
  return (
    <div className="bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
          Veterinary Services
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#1F3D2B]">
          Discover equine veterinary care
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-gray-700">
          Find vets by specialization, clinic location, availability, and
          emergency support.
        </p>
      </main>

      <Footer />
    </div>
  );
}

export default VetsPublic;