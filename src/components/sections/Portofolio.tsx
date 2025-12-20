export default function Portfolio() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-semibold text-center">Selected Works</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white/5 h-64 rounded-2xl" />
          <div className="bg-white/5 h-64 rounded-2xl" />
          <div className="bg-white/5 h-64 rounded-2xl" />
        </div>
      </div>
    </section>
  );
}