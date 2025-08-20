import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CtaSection() {
  return (
    <section className="py-20 bg-[#fad48d]">
      <h2 className="text-4xl font-bold text-center mb-8 text-[#d35a0c]">Haz tu pedido o consulta</h2>
      <p className="text-center mb-12 max-w-xl mx-auto text-gray-800">
        Completa el formulario y nos pondremos en contacto contigo lo antes posible.
      </p>
      <form className="max-w-2xl mx-auto flex flex-col gap-4">
        <Input placeholder="Tu nombre" />
        <Input placeholder="Tu email" />
        <Textarea placeholder="Mensaje" />
        <Button type="submit">Enviar</Button>
      </form>
    </section>
  );
}
