import PublicNavbar from "../../components/public/PublicNavbar";
import Footer from "../../components/public/Footer";

function TrainersPublic() {
  return (
    <div className="bg-[#F7F1E3]">
      <PublicNavbar />

      <main className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A4E2D]">
          Trainers
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#1F3D2B]">
          Find professional horse trainers
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-gray-700">
          Browse trainers for polo, tent pegging, endurance riding, basic
          riding, and competition preparation.
        </p>
      </main>

      <Footer />
    </div>
  );
}

export default TrainersPublic;