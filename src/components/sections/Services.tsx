import { services } from "@/data/services";

export default function Services() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-semibold text-center">Our Expertise</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {services.map((s) => (
            <div key={s.title} className="bg-white/5 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-4 text-orange-400">{s.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}