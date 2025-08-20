export default function ValuesSection() {
  const values = [
    { title: "Natural", desc: "Solo ingredientes frescos y locales." },
    { title: "Artesanal", desc: "Todo hecho a mano con dedicación." },
    { title: "Sostenible", desc: "Cuidamos el medio ambiente en cada paso." },
  ];

  return (
    <section className="py-20 bg-[#ddf8cf]">
      <h2 className="text-4xl font-bold text-center mb-12 text-[#4cbf23]">Nuestros Valores</h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {values.map((v) => (
          <div key={v.title} className="p-6 bg-white rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-2">{v.title}</h3>
            <p className="text-gray-700">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
