import { BookOpen, Clock, GraduationCap, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '../admin/components/ui'
import { PageHero } from '../components/content/PageHero'
import { LibraryCard } from '../components/content/PublicCards'
import { Container } from '../components/ui/Section'
import { useLive } from '../hooks/useLive'
import { cn } from '../lib/cn'
import { listPublished } from '../services/api'
import type { LanguageCode } from '../types'

interface CuratedResource {
  id: string
  categoryKey: string
  level: string
  readTime: string
  title: Record<LanguageCode, string>
  summary: Record<LanguageCode, string>
  historyVsMyth: Record<LanguageCode, string>
  objectives: Record<LanguageCode, string[]>
  content: Record<LanguageCode, string>
}

const curatedResources: CuratedResource[] = [
  {
    id: 'res-ulysses',
    categoryKey: 'ulysses',
    level: 'Group A & B',
    readTime: '4 min',
    title: {
      en: 'Introduction to Ulysses (Odysseus)',
      it: 'Introduzione a Ulisse (Odisseo)',
      tr: 'Ulysses’e (Odysseus) Giriş',
      es: 'Introducción a Ulises (Odiseo)',
    },
    summary: {
      en: 'Meet the clever Greek traveler whose ten-year journey across the Mediterranean inspired generations.',
      it: 'Conosci l’astuto eroe greco il cui viaggio di dieci anni nel Mediterraneo ispira ancora oggi.',
      tr: 'Akdeniz’de on yıl süren yolculuğuyla kuşaklara ilham veren zeki denizciyi tanıyın.',
      es: 'Conoce al ingenioso héroe griego cuyo viaje de diez años por el Mediterráneo sigue inspirando.',
    },
    historyVsMyth: {
      en: 'Mythology: Ulysses is a legendary epic hero. History: The bronze-age trade routes he sailed mirror real ancient maritime voyages.',
      it: 'Mitologia: Ulisse è un eroe epico. Storia: Le rotte marine rispecchiano veri viaggi commerciali antichi.',
      tr: 'Mitoloji: Ulysses efsanevi bir destan kahramanıdır. Tarih: Rotası gerçek Tunç Çağı deniz ticareti yollarını yansıtır.',
      es: 'Mitología: Ulises es un héroe épico. Historia: Sus rutas reflejan verdaderos viajes marítimos antiguos.',
    },
    objectives: {
      en: ['Identify main traits of Ulysses', 'Locate his voyage across the Mediterranean'],
      it: ['Identificare le caratteristiche di Ulisse', 'Individuare il viaggio nel Mediterraneo'],
      tr: ['Ulysses’in temel özelliklerini tanıma', 'Akdeniz rotasını haritada gösterme'],
      es: ['Identificar rasgos de Ulises', 'Ubicar su viaje en el Mediterráneo'],
    },
    content: {
      en: 'Attributed to Homer, the Odyssey tells the return voyage of Ulysses after the Trojan War. Instead of relying only on strength, Ulysses solves challenges through curiosity, planning, and teamwork—making him a wonderful symbol for intercultural learners today.',
      it: 'Attribuita a Omero, l’Odissea racconta il ritorno di Ulisse dopo la guerra di Troia, un viaggio in cui astuzia e collaborazione contano più della forza.',
      tr: 'Homeros’a atfedilen Odysseia destanı, Truva Savaşı sonrası Ulysses’in evine dönüşünü anlatır. Güçten çok merak, akıl ve iş birliği öne çıkar.',
      es: 'La Odisea narra el regreso de Ulises tras la guerra de Troya, donde el ingenio y la cooperación superan a la fuerza.',
    },
  },
  {
    id: 'res-troy',
    categoryKey: 'troy',
    level: 'Group B & C',
    readTime: '5 min',
    title: {
      en: 'Ancient Troy & Archaeological Layers',
      it: 'Antica Troia e Strati Archeologici',
      tr: 'Antik Truva ve Arkeolojik Katmanlar',
      es: 'Antigua Troya y Capas Arqueológicas',
    },
    summary: {
      en: 'Explore the UNESCO site of Hisarlık near Çanakkale where nine cities rose one above another.',
      it: 'Esplora il sito UNESCO di Hisarlık vicino a Çanakkale con nove città sovrapposte.',
      tr: 'Çanakkale yakınındaki Hisarlık’ta üst üste kurulan dokuz antik şehri keşfedin.',
      es: 'Explora el sitio UNESCO de Hisarlık cerca de Çanakkale con nueve ciudades superpuestas.',
    },
    historyVsMyth: {
      en: 'History: Troy is a real archaeological city dating back over 4,000 years. Myth: The Wooden Horse belongs to epic storytelling.',
      it: 'Storia: Troia è una vera città archeologica. Mito: Il Cavallo di legno appartiene al racconto epico.',
      tr: 'Tarih: Truva 4.000 yılı aşkın gerçek bir arkeolojik kenttir. Mit: Tahta At destansı anlatının parçasıdır.',
      es: 'Historia: Troya es una ciudad arqueológica real. Mito: El Caballo de madera pertenece al relato épico.',
    },
    objectives: {
      en: ['Understand archaeological stratification', 'Distinguish myth from historical evidence'],
      it: ['Comprendere la stratificazione archeologica', 'Distinguere mito e prova storica'],
      tr: ['Arkeolojik katmanlaşmayı kavrama', 'Mit ile tarihi kanıtı ayırt etme'],
      es: ['Comprender la estratificación arqueológica', 'Distinguir mito e historia'],
    },
    content: {
      en: 'Standing near the entrance of the Dardanelles strait, ancient Troy controlled trade between the Aegean and Black Seas. Today visitors can walk past massive stone walls spanning from Early Bronze Age Troy I to Roman Troy IX.',
      it: 'Situata presso l’ingresso dei Dardanelli, Troia controllava i commerci tra l’Egeo e il Mar Nero attraverso nove grandi epoche storiche.',
      tr: 'Çanakkale Boğazı girişinde yer alan Truva, Ege ve Karadeniz arasındaki ticareti kontrol ediyordu. Bugün ziyaretçiler Truva I’den Roma dönemindeki Truva IX’a kadar uzanan surları görebilir.',
      es: 'Situada junto a los Dardanelos, Troya controlaba el comercio entre el Egeo y el Mar Negro a lo largo de nueve etapas.',
    },
  },
  {
    id: 'res-partenope',
    categoryKey: 'partenope',
    level: 'All Groups',
    readTime: '4 min',
    title: {
      en: 'The Legend of Partenope & Naples',
      it: 'La Leggenda di Partenope e Napoli',
      tr: 'Partenope Efsanesi ve Napoli',
      es: 'La Leyenda de Parténope y Nápoles',
    },
    summary: {
      en: 'Discover how the poetic Siren legend became intertwined with the founding of Naples.',
      it: 'Scopri come la leggenda poetica della Sirena si intreccia con la fondazione di Napoli.',
      tr: 'Şiirsel Siren efsanesinin Napoli’nin kuruluşuyla nasıl bütünleştiğini keşfedin.',
      es: 'Descubre cómo la leyenda de la sirena se entrelaza con la fundación de Nápoles.',
    },
    historyVsMyth: {
      en: 'Myth: The Siren Partenope washed ashore near Megaride. History: Greek settlers founded Parthenope and later Neapolis ("New City").',
      it: 'Mito: La Sirena Partenope giunse a Megaride. Storia: I coloni greci fondarono Partenope e poi Neapolis.',
      tr: 'Mit: Siren Partenope Megaride kıyılarına ulaştı. Tarih: Yunan yerleşimciler Partenope ve ardından Neapolis’i kurdu.',
      es: 'Mito: Parténope llegó a Megaride. Historia: Los colonos griegos fundaron Parténope y luego Neápolis.',
    },
    objectives: {
      en: ['Connect Naples’ name to ancient Greek roots', 'Retell the legend through creative art'],
      it: ['Collegare il nome di Napoli alle radici greche', 'Raccontare il mito attraverso l’arte'],
      tr: ['Napoli’nin adını antik Yunan kökleriyle bağdaştırma', 'Efsaneyi sanatla yeniden anlatma'],
      es: ['Conectar el nombre de Nápoles con sus raíces griegas', 'Relatar el mito mediante el arte'],
    },
    content: {
      en: 'For centuries, Partenope has symbolized music, beauty, and hospitality around the Gulf of Naples. Today, our eTwinning project uses this shared Mediterranean heritage to bring students from Türkiye and Italy closer together.',
      it: 'Per secoli Partenope ha simboleggiato musica, bellezza e accoglienza nel Golfo di Napoli, unendo studenti di Turchia e Italia.',
      tr: 'Yüzyıllar boyunca Partenope Napoli Körfezi’nde müziğin, güzelliğin ve misafirperverliğin sembolü olmuştur. Projemiz bu ortak Akdeniz mirasıyla Türkiye ve İtalya’daki öğrencileri buluşturuyor.',
      es: 'Durante siglos Parténope simbolizó música, belleza y hospitalidad en el Golfo de Nápoles, uniendo a estudiantes de Turquía e Italia.',
    },
  },
  {
    id: 'res-worksheet',
    categoryKey: 'worksheets',
    level: 'Group A & B',
    readTime: '6 min',
    title: {
      en: 'Classroom Activity: Map the Sea Voyage',
      it: 'Attività in Classe: Mappa del Viaggio',
      tr: 'Sınıf Etkinliği: Deniz Yolculuğunu Haritala',
      es: 'Actividad de Aula: Mapa del Viaje',
    },
    summary: {
      en: 'A ready-to-use classroom guide comparing Çanakkale and Naples on a Mediterranean map.',
      it: 'Una guida pratica per confrontare Çanakkale e Napoli sulla mappa del Mediterraneo.',
      tr: 'Akdeniz haritasında Çanakkale ve Napoli’yi karşılaştıran hazır sınıf rehberi.',
      es: 'Una guía práctica para comparar Çanakkale y Nápoles en el mapa del Mediterráneo.',
    },
    historyVsMyth: {
      en: 'Educational Activity — mixes real geography with creative mythological storytelling.',
      it: 'Attività educativa — unisce geografia reale e narrazione mitologica creativa.',
      tr: 'Eğitici Etkinlik — gerçek coğrafya bilgisini yaratıcı mitolojik hikaye anlatımıyla birleştirir.',
      es: 'Actividad educativa — combina geografía real con narrativa mitológica creativa.',
    },
    objectives: {
      en: ['Measure sea distance between Türkiye and Italy', 'Share vocabulary words in 4 languages'],
      it: ['Misurare la distanza tra Turchia e Italia', 'Condividere parole in 4 lingue'],
      tr: ['Türkiye ile İtalya arasındaki deniz mesafesini keşfetme', '4 dilde kelimeler paylaşma'],
      es: ['Explorar la distancia entre Turquía e Italia', 'Compartir vocabulario en 4 idiomas'],
    },
    content: {
      en: 'Step 1: Circle Çanakkale and Naples. Step 2: Trace a gentle sailing curve through the Aegean and Ionian Seas. Step 3: Write one friendly greeting and one sea word in English, Italian, Turkish, and Spanish.',
      it: 'Passo 1: Cerchia Çanakkale e Napoli. Passo 2: Traccia la rotta tra Egeo e Ionio. Passo 3: Scrivi un saluto e una parola del mare nelle quattro lingue.',
      tr: '1. Adım: Çanakkale ve Napoli’yi daire içine alın. 2. Adım: Ege ve İyon denizleri üzerinden bir yelken rotası çizin. 3. Adım: Dört dilde bir selam ve bir deniz kelimesi yazın.',
      es: 'Paso 1: Marca Çanakkale y Nápoles. Paso 2: Traza la ruta por el Egeo y el Jónico. Paso 3: Escribe un saludo y una palabra del mar en cuatro idiomas.',
    },
  },
]

const categoryFilterKeys = ['all', 'ulysses', 'troy', 'partenope', 'worksheets']

export default function LibraryPage() {
  const { t, i18n } = useTranslation()
  const lang = (['en', 'it', 'tr', 'es'].includes(i18n.resolvedLanguage ?? '') ? i18n.resolvedLanguage : 'en') as LanguageCode
  const { data: items = [] } = useLive(() => listPublished({ type: 'library' }), ['items'])
  const [selectedCat, setSelectedCat] = useState('all')
  const [search, setSearch] = useState('')
  const [reading, setReading] = useState<CuratedResource | null>(null)

  const filteredCurated = useMemo(() => {
    const q = search.trim().toLowerCase()
    return curatedResources.filter((r) => {
      const catOk = selectedCat === 'all' || r.categoryKey === selectedCat
      const textOk = !q || r.title[lang].toLowerCase().includes(q) || r.summary[lang].toLowerCase().includes(q)
      return catOk && textOk
    })
  }, [selectedCat, search, lang])

  return (
    <>
      <PageHero icon={BookOpen} title={t('nav.library')} intro={t('pages.library.intro')} />

      <section className="py-12 sm:py-14">
        <Container className="space-y-12">
          {/* Search + Category filter toolbar */}
          <div className="flex flex-col gap-4 rounded-3xl border border-navy/10 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categoryFilterKeys.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedCat(key)}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                    selectedCat === key ? 'bg-navy text-ivory' : 'bg-sand-light text-navy hover:bg-sand',
                  )}
                >
                  {t(`libraryHub.categories.${key}`)}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink/45" aria-hidden />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('libraryHub.searchPlaceholder')}
                className="w-full rounded-full border border-navy/15 bg-ivory py-2 pr-4 pl-10 text-sm text-ink focus:border-sea focus:outline-none"
              />
            </div>
          </div>

          {/* Curated Structured On-Screen Educational Library */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-semibold text-navy">{t('libraryHub.curatedTitle')}</h2>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[0.68rem] font-extrabold text-amber-900 uppercase">
                {t('libraryHub.demoBadge')}
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCurated.map((res) => (
                <article
                  key={res.id}
                  className="card-3d flex flex-col rounded-3xl border border-navy/10 bg-white p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sea/12 px-2.5 py-0.5 text-[0.68rem] font-bold text-sea uppercase">
                      {t(`libraryHub.categories.${res.categoryKey}`)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-ink/55">
                      <Clock className="size-3" aria-hidden /> {res.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy">{res.title[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{res.summary[lang]}</p>
                  <div className="mt-auto pt-5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/55">
                      <GraduationCap className="size-3.5" aria-hidden /> {res.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReading(res)}
                      className="rounded-full bg-terracotta px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#b55f3c]"
                    >
                      {t('libraryHub.previewBtn')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Published teacher/student uploads */}
          {items.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold text-navy">{t('libraryHub.communityUploadsTitle')}</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((i) => (
                  <li key={i.id}>
                    <LibraryCard item={i} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <Modal
        open={reading !== null}
        onOpenChange={(open) => !open && setReading(null)}
        title={reading?.title[lang] ?? ''}
        description={reading?.summary[lang]}
        wide
      >
        {reading && (
          <div className="space-y-5 text-sm leading-relaxed">
            <div className="rounded-2xl bg-sand-light/60 p-4 text-ink">
              <p>{reading.content[lang]}</p>
            </div>
            <div className="rounded-2xl bg-sea/8 p-4">
              <p className="text-xs font-extrabold tracking-wider text-sea uppercase">{t('libraryHub.historyVsMythLabel')}</p>
              <p className="mt-1 text-ink">{reading.historyVsMyth[lang]}</p>
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-wider text-navy uppercase">{t('libraryHub.objectivesLabel')}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">
                {reading.objectives[lang].map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
