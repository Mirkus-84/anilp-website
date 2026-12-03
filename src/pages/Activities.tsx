import { ActivityCard } from '../components/ActivityCard'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { WebinarPreview } from '../components/WebinarPreview'
import { activities } from '../data/site'

export function Activities() {
  return (
    <>
      <Seo
        title="Attività | ANILP"
        description="Le aree di attività di ANILP: tutela, rappresentanza, formazione, informazione, convenzioni ed eventi."
      />
      <PageHero
        badge="Aree di lavoro"
        title="Attività"
        text="ANILP intende sviluppare iniziative professionali, legislative, formative, informative e organizzative per gli associati."
      />
      <WebinarPreview />
      <section className="bg-slate-50 py-20">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {activities.map((item) => (
            <ActivityCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </>
  )
}
