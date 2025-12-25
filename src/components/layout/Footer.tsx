export default function Footer() {
  return (
    <>
      <section
        id="contact"
        className="py-32 px-6 flex items-center justify-center bg-[url(@/assets/images/background_footer.png)] bg-cover overflow-hidden relative w-full"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Let's bring your idea to life and start something meaningful
            together.
          </p>
          <button className="px-10 py-5 bg-white text-black text-lg font-bold rounded-full hover:scale-105 transition-transform cursor-pointer">
            Let's Kolaborate
          </button>
        </div>
      </section>

      <footer className="py-8 bg-black text-white/40 text-center text-sm border-t border-white/10">
        <p>
          &copy; {new Date().getFullYear()} Kolaboravis Studio. All rights
          reserved.
        </p>
      </footer>
    </>
  )
}
