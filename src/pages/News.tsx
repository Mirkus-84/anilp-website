import { NewsCard } from '../components/NewsCard'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { news } from '../data/site'

export function News() {
  return (
    <>
      <Seo
        title="News | ANILP"
        description="Notizie, approfondimenti e aggiornamenti istituzionali dell’associazione ANILP sulla libera professione infermieristica."
      />
      <PageHero
        badge="Aggiornamenti istituzionali"
        title="News"
        text="Notizie sulla vita associativa, aggiornamenti istituzionali e approfondimenti dedicati agli infermieri liberi professionisti."
      />
      <section className="bg-white py-20">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-3">
            {news.map((item) => (
              <NewsCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
