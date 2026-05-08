function FeaturedCard({ title, category, location, price }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="h-56 bg-gradient-to-br from-[#1F3D2B] via-[#7A4E2D] to-[#C89B3C]" />

      <div className="p-6">
        <p className="text-sm font-bold uppercase tracking-widest text-[#7A4E2D]">
          {category}
        </p>

        <h3 className="mt-2 text-2xl font-bold text-[#1F3D2B]">{title}</h3>

        <p className="mt-2 text-gray-600">{location}</p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-lg font-bold text-[#7A4E2D]">{price}</p>

          <button className="rounded-full bg-[#1F3D2B] px-4 py-2 text-sm font-semibold text-white">
            View
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeaturedCard;