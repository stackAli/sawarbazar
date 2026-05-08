function TestimonialCard({ quote, name, role }) {
  return (
    <div className="rounded-3xl bg-white p-7 shadow-sm">
      <p className="text-5xl leading-none text-[#C89B3C]">“</p>

      <p className="mt-2 leading-8 text-gray-700">{quote}</p>

      <div className="mt-6">
        <h4 className="font-bold text-[#1F3D2B]">{name}</h4>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
}

export default TestimonialCard;