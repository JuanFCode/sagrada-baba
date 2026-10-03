import NewsletterForm from './NewsletterForm'

export default function NewsletterBand() {
  return (
    <section className="bg-gradient-to-r from-cosmos via-fuchsia-600 to-gold px-5 md:px-10 py-20">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-heavy font-black italic uppercase text-4xl md:text-6xl text-white tracking-tighter leading-none">
          Únete al ritual
        </h2>
        <p className="mt-4 text-white/90 text-lg">Drops, promos y lanzamientos antes que nadie.</p>
        <div className="mt-8 max-w-xl mx-auto">
          <NewsletterForm variant="pill" />
        </div>
      </div>
    </section>
  )
}
