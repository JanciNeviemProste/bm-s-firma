import { useEffect, useRef } from 'react'

const SERVICES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Elektroinštalácie',
    description:
      'Kompletné elektroinštalácie v novostavbách aj pri rekonštrukciách. Navrhujem a realizujem spoľahlivé elektrické rozvody podľa platných slovenských noriem STN a európskych smerníc EN. Každá inštalácia je vyhotovená s dôrazom na bezpečnosť, kvalitu a dlhú životnosť celého systému.',
    image: 'https://loremflickr.com/800/500/electrician,wiring,installation?random=2',
    imageAlt: 'Elektroinštalácia – rozvody a zapojenie',
    delay: 'fade-in-delay-1',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M4.93 4.93l1.41 1.41M18.66 18.66l1.41 1.41M2 12H4M20 12h2M12 2v2M12 20v2" />
      </svg>
    ),
    title: 'Opravy a poruchy',
    description:
      'Rýchle a spoľahlivé odstraňovanie porúch elektroinštalácií. Diagnostikujem a riešim výpadky ističov, poruchy zásuviek, prepálené vedenia aj komplikovanejšie závady elektrickej siete. Dostupný aj pri urgentných poruchách – zavolajte a dohodnem sa na termíne čo najskôr.',
    image: 'https://loremflickr.com/800/500/electrical,repair,maintenance?random=3',
    imageAlt: 'Oprava elektrickej poruchy',
    delay: 'fade-in-delay-2',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: 'Revízie elektroinštalácií',
    description:
      'Odborné revízie elektroinštalácií pre domácnosti, bytové domy aj komerčné priestory. Revízna správa je nevyhnutná pri kolaudácii, predaji alebo prenájme nehnuteľnosti. Revízie vykonávam v súlade so zákonom č. 124/2006 Z. z. a vydávam platnú revíznu správu.',
    image: 'https://loremflickr.com/800/500/electrical,inspection,certificate?random=4',
    imageAlt: 'Revízia elektroinštalácie – kontrola a správa',
    delay: 'fade-in-delay-3',
  },
]

function useScrollAnimation(ref) {
  useEffect(() => {
    const elements = ref.current?.querySelectorAll('.fade-in')
    if (!elements) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ref])
}

export default function Features() {
  const sectionRef = useRef(null)
  useScrollAnimation(sectionRef)

  return (
    <section
      id="sluzby"
      className="py-16 lg:py-24 bg-gray-900"
      aria-label="Naše služby"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="fade-in text-center mb-16">
          <span className="inline-block text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Čo ponúkam
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Elektrické služby na mieru
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Komplexné elektrické práce pre váš domov aj podnik v Bratislave a okolí. Každú zákazku
            beriem zodpovedne a odovzdávam načas.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className={`fade-in ${service.delay} group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:border-blue-500/30 hover:scale-[1.02] transition-all duration-300`}
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed opacity-90">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="fade-in fade-in-delay-4 text-center mt-12">
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 hover:border-blue-500/60 text-blue-400 hover:text-blue-300 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Mám záujem o službu
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
