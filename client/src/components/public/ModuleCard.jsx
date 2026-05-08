function ModuleCard({ title, description, icon }) {
  return (
    <div className="group rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F1E3] text-3xl">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-bold text-[#1F3D2B]">{title}</h3>

      <p className="mt-3 leading-7 text-gray-600">{description}</p>

      <button className="mt-6 font-semibold text-[#7A4E2D] transition group-hover:text-[#1F3D2B]">
        Explore →
      </button>
    </div>
  );
}

export default ModuleCard;