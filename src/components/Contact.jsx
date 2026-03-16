import { useState, useRef, useEffect } from 'react'

const CONTACT_INFO = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: 'Telefón',
    value: '+421 905 234 567',
    href: 'tel:+421905234567',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'E-mail',
    value: 'peter.novak@elektrikar-ba.sk',
    href: 'mailto:peter.novak@elektrikar-ba.sk',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Adresa',
    value: 'Ružinovská 12, 821 01 Bratislava',
    href: 'https://maps.google.com/?q=Ružinovská+12+Bratislava',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: 'Pracovná doba',
    value: 'Po – Pia: 7:00 – 18:00\nSobota: 8:00 – 13:00',
    href: null,
  },
]

function useScrollAnimation(ref) {
  useEffect(() => {
    const elements = ref.current?.querySelectorAll('.fade-in')
    if (!elements) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ref])
}

export default function Contact() {
  const sectionRef = useRef(null)
  useScrollAnimation(sectionRef)

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    'w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300'

  return (
    <section
      id="kontakt"
      className="py-16 lg:py-24 bg-gray-950"
      aria-label="Kontakt"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="fade-in text-center mb-16">
          <span className="inline-block text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Kontakt
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Napíšte mi alebo zavolajte
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Máte otázku alebo záujem o moje služby? Neváhajte ma kontaktovať. Zvyčajne odpisujem
            do 24 hodín.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="fade-in fade-in-delay-1">
            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-white mb-6">Odošlite dopyt</h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white">Správa odoslaná!</h4>
                  <p className="text-gray-400">Ďakujem za váš dopyt. Ozvem sa vám čo najskôr.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="mt-2 text-blue-400 hover:text-blue-300 text-sm font-medium underline transition-colors duration-200"
                  >
                    Odoslať ďalší dopyt
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-col gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Meno a priezvisko <span className="text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Ján Novák"
                        className={inputClass}
                        autoComplete="name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                        E-mailová adresa <span className="text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="jan.novak@email.sk"
                        className={inputClass}
                        autoComplete="email"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Predmet správy <span className="text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        placeholder="Napr. Záujem o revíziu elektroinštalácie"
                        className={inputClass}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Správa <span className="text-blue-400" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Popíšte, s čím potrebujete pomôcť..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                    >
                      Odoslať správu
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Contact info */}
          <div className="fade-in fade-in-delay-2 flex flex-col gap-6">
            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-white mb-6">Kontaktné údaje</h3>
              <ul className="flex flex-col gap-6" role="list">
                {CONTACT_INFO.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    {item.icon}
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-200 hover:text-blue-400 transition-colors duration-200 font-medium whitespace-pre-line"
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-200 font-medium whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* About me teaser */}
            <div
              id="o-mne"
              className="bg-gradient-to-br from-blue-900/30 to-gray-900/60 border border-blue-800/30 rounded-xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-blue-500/30 shrink-0">
                  <img
                    src="https://loremflickr.com/200/200/man,portrait?random=5"
                    alt="Peter Novák – elektrikár"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-base">Peter Novák</p>
                  <p className="text-blue-400 text-sm">Certifikovaný elektrikár</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Som certifikovaný elektrikár s viac ako 15-ročnými skúsenosťami v oblasti elektro­inštalácií.
                Pracujem pre súkromné osoby aj firmy po celej Bratislave a Bratislavskom kraji. Zakladám si na
                dôslednosti, bezpečnosti a férovom prístupe ku každej zákazke.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
