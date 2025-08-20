import { Card } from "@/components/ui/card";

const products = [
  { name: "Empanada", price: "3€", img: "/src/assets/empanadas.jpg" },
  { name: "Pan Artesanal", price: "2€", img: "/src/assets/pan.jpg" },
  { name: "Ensalada", price: "4€", img: "/src/assets/ensalada.jpg" },
];

export default function ProductsSection() {
  return (
    <section className="py-20 bg-[#fef8ec]">
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e57710]">Nuestros Productos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((p) => (
          <Card key={p.name} className="overflow-hidden shadow-lg">
            <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-gray-700">{p.price}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
