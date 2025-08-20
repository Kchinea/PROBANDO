import { Carousel, Card } from "@/components/ui/cards-carousel";

const cards = [
  {
    src: "/DELINESA-IMG/polvito.jpg",
    title: "Polvito uruguayo",
    category: "Postre",
    content: <p>Un clásico dulce artesanal con sabor único.</p>,
  },
  {
    src: "/DELINESA-IMG/frutos-bosque.jpg",
    title: "Frutos del bosque",
    category: "Tarta",
    content: <p>Frescura y sabor en cada bocado.</p>,
  },
  {
    src: "/DELINESA-IMG/maracuya.jpg",
    title: "Tarta de maracuyá",
    category: "Tarta",
    content: <p>Exótica y cremosa, hecha con fruta natural.</p>,
  },
  {
    src: "/DELINESA-IMG/falafel.jpg",
    title: "Falafel",
    category: "Vegano",
    content: <p>Bolitas de garbanzo especiadas, perfectas para compartir.</p>,
  },
  {
    src: "/DELINESA-IMG/saquitos-guayaba.jpg",
    title: "Saquitos de guayaba",
    category: "Dulce",
    content: <p>Rellenos de guayaba, suaves y deliciosos.</p>,
  },
  {
    src: "/DELINESA-IMG/saquitos-mojo.jpg",
    title: "Saquitos de mojo",
    category: "Salado",
    content: <p>Con mojo picón, sabor canario auténtico.</p>,
  },
  {
    src: "/DELINESA-IMG/variado-pollo-morcilla.jpeg",
    title: "Variado pollo y morcilla",
    category: "Empanadas",
    content: <p>Empanadas artesanales con rellenos variados.</p>,
  },
];

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#e8f5e9] via-[#f0fce9] to-[#d0f5c7] pt-24">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-[#379818] drop-shadow-lg text-center leading-tight">
        Deliciosa comida artesanal
      </h1>
      <p className="mb-8 text-xl text-gray-700 text-center max-w-2xl font-medium bg-white/60 rounded-xl px-6 py-4 shadow-lg backdrop-blur">
        Sabor auténtico, ingredientes naturales, hechos con amor.
      </p>
      <div className="w-full max-w-7xl">
        <Carousel
          items={cards.map((card, idx) => (
            <Card key={card.title + idx} card={card} index={idx} />
          ))}
        />
      </div>
    </section>
    
  );
}
