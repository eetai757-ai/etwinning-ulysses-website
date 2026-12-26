import { CheckCircle2, ChevronLeft, ChevronRight, Compass, Landmark, MapPin, Ship, Waves } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/content/PageHero'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Section'
import { cn } from '../lib/cn'
import type { LanguageCode } from '../types'

interface JourneyStop {
  id: string
  number: number
  leftPct: number
  topPct: number
  icon: typeof Landmark
  title: Record<LanguageCode, string>
  coordsNote: string
  history: Record<LanguageCode, string>
  myth: Record<LanguageCode, string>
  funFact: Record<LanguageCode, string>
  question: Record<LanguageCode, string>
}

const stops: JourneyStop[] = [
  {
    id: 'canakkale',
    number: 1,
    leftPct: 16,
    topPct: 58,
    icon: Landmark,
    title: {
      en: 'Çanakkale / Dardanelles',
      it: 'Çanakkale / Dardanelli',
      tr: 'Çanakkale Boğazı',
      es: 'Çanakkale / Dardanelos',
    },
    coordsNote: '40.15° N, 26.41° E (stylized classroom marker)',
    history: {
      en: 'The Dardanelles strait connects the Aegean Sea to the Sea of Marmara and has been a vital bridge between Europe and Asia for millennia.',
      it: 'Lo stretto dei Dardanelli collega il Mar Egeo al Mar di Marmara ed è un ponte storico tra Europa e Asia.',
      tr: 'Çanakkale Boğazı, Ege Denizi ile Marmara Denizi’ni birleştirerek binlerce yıldır Avrupa ve Asya arasında stratejik bir köprü olmuştur.',
      es: 'El estrecho de los Dardanelos une el Egeo con el Mármara, siendo un puente milenario entre Europa y Asia.',
    },
    myth: {
      en: 'Known in antiquity as the Hellespont, it inspired tales of legendary sea crossings and heroic departures.',
      it: 'Conosciuto nell’antichità come Ellesponto, ispirò racconti di traversate leggendarie.',
      tr: 'Antik çağda Hellespontos adıyla anılan bu boğaz, pek çok kahramanlık ve deniz yolculuğu efsanesine ilham vermiştir.',
      es: 'Conocido en la antigüedad como Helesponto, inspiró relatos de travesías legendarias.',
    },
    funFact: {
      en: 'Students can see both continents—Europe and Asia—across the narrow blue strait.',
      it: 'Dalla riva si possono osservare insieme due continenti: Europa e Asia.',
      tr: 'Boğazın kıyısından Avrupa ve Asya kıtalarını aynı anda görebilirsiniz.',
      es: 'Desde la orilla se pueden contemplar dos continentes a la vez: Europa y Asia.',
    },
    question: {
      en: 'Why do straits like the Dardanelles become important meeting points of cultures?',
      it: 'Perché stretti come i Dardanelli diventano importanti incontri tra culture?',
      tr: 'Çanakkale gibi boğazlar neden farklı kültürlerin buluşma noktası olur?',
      es: '¿Por qué estrechos como los Dardanelos se convierten en puntos de encuentro cultural?',
    },
  },
  {
    id: 'troy',
    number: 2,
    leftPct: 33,
    topPct: 67,
    icon: Ship,
    title: {
      en: 'Ancient Troy & Sailing Departure',
      it: 'Antica Troia e Partenza',
      tr: 'Antik Truva ve Yelken Açış',
      es: 'Antigua Troya y Partida',
    },
    coordsNote: '39.96° N, 26.24° E (stylized classroom marker)',
    history: {
      en: 'Archaeological excavations at Hisarlık uncovered nine stacked cities dating back over 4,000 years—inscribed on the UNESCO World Heritage List.',
      it: 'Gli scavi di Hisarlık hanno portato alla luce nove città sovrapposte patrimonio UNESCO.',
      tr: 'Hisarlık’taki kazılar, 4.000 yıldan eskiye uzanan ve UNESCO Dünya Mirası olan dokuz şehir katmanını ortaya çıkardı.',
      es: 'Las excavaciones en Hisarlık revelaron nueve ciudades superpuestas patrimonio de la UNESCO.',
    },
    myth: {
      en: 'In Greek tradition, Ulysses imagined the Wooden Trojan Horse here before beginning his long sea voyage home.',
      it: 'Secondo la tradizione greca, qui Ulisse ideò il Cavallo di Troia prima del lungo viaggio di ritorno.',
      tr: 'Yunan mitolojisinde Ulysses, uzun deniz yolculuğuna çıkmadan önce Tahta Truva Atı planını burada kurguladı.',
      es: 'Según la tradición griega, Ulises ideó aquí el Caballo de Troya antes de su largo regreso.',
    },
    funFact: {
      en: 'The coastline moved over centuries as rivers deposited silt, leaving ancient Troy inland today.',
      it: 'La linea di costa è cambiata nei secoli a causa dei sedimenti fluviali.',
      tr: 'Nehirlerin taşıdığı alüvyonlar nedeniyle kıyı çizgisi yüzyıllar içinde değişerek antik Truva’yı içeride bırakmıştır.',
      es: 'La costa cambió con los siglos debido a los sedimentos fluviales.',
    },
    question: {
      en: 'How can archaeologists tell the difference between historical evidence and poetic myth?',
      it: 'Come distinguono gli archeologi tra prove storiche e mito poetico?',
      tr: 'Arkeologlar tarihsel kanıtlar ile mitolojik anlatılar arasındaki farkı nasıl belirler?',
      es: '¿Cómo distinguen los arqueólogos entre evidencia histórica y mito poético?',
    },
  },
  {
    id: 'crossing',
    number: 3,
    leftPct: 51,
    topPct: 68,
    icon: Waves,
    title: {
      en: 'Open Mediterranean Crossing',
      it: 'Traversata del Mediterraneo',
      tr: 'Açık Akdeniz Geçişi',
      es: 'Travesía del Mediterráneo',
    },
    coordsNote: 'Central Mediterranean Sea (stylized)',
    history: {
      en: 'Ancient sailors navigated using stars, sun angles, wind patterns, and coastal landmarks across the calm summer Mediterranean.',
      it: 'Gli antichi marinai navigavano seguendo le stelle, il sole, i venti e i punti costieri.',
      tr: 'Antik denizciler yıldızları, güneşi, rüzgar yönlerini ve kıyı işaretlerini izleyerek Akdeniz’i aşıyordu.',
      es: 'Los antiguos navegantes se guiaban por las estrellas, el sol, los vientos y la costa.',
    },
    myth: {
      en: 'Ulysses faced shifting winds, sea monsters, and island trials that tested courage, patience, and teamwork.',
      it: 'Ulisse affrontò venti mutevoli e prove marine che misero alla prova coraggio e astuzia.',
      tr: 'Ulysses bu sularda cesaret, sabır ve iş birliğini sınayan fırtınalar ve mitolojik engellerle karşılaştı.',
      es: 'Ulises enfrentó vientos cambiantes y pruebas marinas que exigieron valentía e ingenio.',
    },
    funFact: {
      en: 'The word "Mediterranean" comes from Latin meaning "in the middle of the land."',
      it: 'La parola "Mediterraneo" deriva dal latino e significa "in mezzo alle terre".',
      tr: '"Mediterranean" kelimesi Latince "karaların ortasındaki deniz" anlamına gelir.',
      es: '"Mediterráneo" procede del latín y significa "en medio de la tierra".',
    },
    question: {
      en: 'What modern tools help sailors cross seas compared to ancient wooden ships?',
      it: 'Quali strumenti moderni aiutano i marinai rispetto alle antiche navi?',
      tr: 'Günümüz denizcileri antik gemilere kıyasla hangi modern araçları kullanıyor?',
      es: '¿Qué herramientas modernas ayudan a los navegantes frente a los barcos antiguos?',
    },
  },
  {
    id: 'isles',
    number: 4,
    leftPct: 68,
    topPct: 61,
    icon: Landmark,
    title: {
      en: 'Mythological Isles & Heritage',
      it: 'Isole Mitologiche ed Eredità',
      tr: 'Mitolojik Adalar ve Miras',
      es: 'Islas Mitológicas y Herencia',
    },
    coordsNote: 'Aegean–Ionian–Tyrrhenian Heritage Arc (stylized)',
    history: {
      en: 'Greek colonists built harbors, temples, and theaters across southern Italy (Magna Graecia), sharing language, art, and olive cultivation.',
      it: 'I coloni greci costruirono porti, templi e teatri nell’Italia meridionale (Magna Grecia).',
      tr: 'Antik Yunan yerleşimcileri Güney İtalya’da (Magna Graecia) limanlar, tapınaklar ve tiyatrolar kurarak ortak bir kültür mirası oluşturdu.',
      es: 'Los colonos griegos construyeron puertos, templos y teatros en el sur de Italia (Magna Grecia).',
    },
    myth: {
      en: 'Islands along the route preserved songs of Sirens, protective gods of the sea, and stories passed down by travelers.',
      it: 'Le isole lungo la rotta custodivano canti di Sirene e racconti tramandati dai viaggiatori.',
      tr: 'Rota üzerindeki adalar, Sirenlerin şarkıları ve deniz tanrıları hakkında kuşaktan kuşağa aktarılan efsaneleri yaşattı.',
      es: 'Las islas de la ruta conservaron cantos de sirenas e historias transmitidas por viajeros.',
    },
    funFact: {
      en: 'Many Mediterranean cities share similar pottery motifs, musical rhythms, and words for sea life.',
      it: 'Molte città mediterranee condividono motivi decorativi, ritmi e parole del mare.',
      tr: 'Birçok Akdeniz şehri benzer seramik motiflerini, müzik ritimlerini ve denizcilik kelimelerini paylaşır.',
      es: 'Muchas ciudades mediterráneas comparten motivos cerámicos, ritmos y palabras del mar.',
    },
    question: {
      en: 'Can you name one shared tradition between coastal towns in Türkiye and Italy?',
      it: 'Sai citare una tradizione condivisa tra città costiere turche e italiane?',
      tr: 'Türkiye ve İtalya’daki kıyı şehirlerinin paylaştığı ortak bir geleneğe örnek verebilir misiniz?',
      es: '¿Puedes nombrar una tradición compartida entre costas de Turquía e Italia?',
    },
  },
  {
    id: 'naples',
    number: 5,
    leftPct: 84,
    topPct: 48,
    icon: MapPin,
    title: {
      en: 'Gulf of Naples & Partenope',
      it: 'Golfo di Napoli e Partenope',
      tr: 'Napoli Körfezi ve Partenope',
      es: 'Golfo de Nápoles y Parténope',
    },
    coordsNote: '40.85° N, 14.27° E (stylized classroom marker)',
    history: {
      en: 'Founded by Greek settlers in the 8th–6th centuries BCE as Parthenope and later Neapolis ("New City"), Naples grew into a vibrant Mediterranean capital.',
      it: 'Fondata come Partenope e poi Neapolis ("Città Nuova"), Napoli è diventata una capitale mediterranea.',
      tr: 'MÖ 8–6. yüzyıllarda Partenope ve ardından Neapolis ("Yeni Şehir") olarak kurulan Napoli, canlı bir Akdeniz kültür merkezidir.',
      es: 'Fundada como Parténope y luego Neápolis ("Ciudad Nueva"), Nápoles floreció como capital mediterránea.',
    },
    myth: {
      en: 'Legend tells that the Siren Partenope rested in the Bay of Naples, becoming a lasting symbol of beauty, music, and welcome.',
      it: 'La leggenda narra che la Sirena Partenope riposò nella baia, simbolo eterno di bellezza e musica.',
      tr: 'Efsaneye göre Siren Partenope Napoli Körfezi’nde dinlenmiş ve güzelliğin, müziğin, misafirperverliğin simgesi olmuştur.',
      es: 'La leyenda cuenta que la sirena Parténope reposó en la bahía, símbolo de belleza y música.',
    },
    funFact: {
      en: 'Naples is overlooked by Mount Vesuvius, whose volcanic hills frame the sunlit gulf.',
      it: 'Napoli è dominata dal Monte Vesuvio che incornicia il golfo assolato.',
      tr: 'Napoli Körfezi’nin arka planında görkemli Vezüv Yanardağı yükselir.',
      es: 'Nápoles está flanqueada por el imponente Monte Vesubio.',
    },
    question: {
      en: 'How does the legend of Partenope connect students in Naples with the story of Troy?',
      it: 'In che modo la leggenda di Partenope unisce Napoli alla storia di Troia?',
      tr: 'Partenope efsanesi Napoli’deki öğrencileri Truva’nın hikayesiyle nasıl buluşturuyor?',
      es: '¿Cómo conecta la leyenda de Parténope a Nápoles con la historia de Troya?',
    },
  },
]

export default function JourneyPage() {
  const { t, i18n } = useTranslation()
  const lang = (['en', 'it', 'tr', 'es'].includes(i18n.resolvedLanguage ?? '') ? i18n.resolvedLanguage : 'en') as LanguageCode
  const [activeIndex, setActiveIndex] = useState(0)
  const [completed, setCompleted] = useState<string[]>([stops[0].id])

  const active = stops[activeIndex]
  const mapBg = `${import.meta.env.BASE_URL}assets/journey-map-bg.jpg`

  const selectStop = (index: number) => {
    setActiveIndex(index)
    const id = stops[index].id
    setCompleted((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const toggleCompleted = (id: string) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <>
      <PageHero icon={Compass} title={t('nav.journey')} intro={t('pages.journey.intro')} />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          {/* Interactive grs9 Reference Map Frame */}
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#1b4a7a]/60 bg-[#082b54] shadow-lift">
            {/* Top Prototype Badge */}
            <div className="relative z-20 flex flex-col items-center px-4 pt-4">
              <span className="rounded-full bg-[#e8eef7] px-3 py-0.5 text-[0.65rem] font-extrabold tracking-widest text-[#0d2d52] uppercase shadow-sm">
                {t('journeyMap.prototypeBadge')}
              </span>
              <p className="mt-1.5 max-w-xl rounded-2xl bg-[#0a2342]/80 px-4 py-1.5 text-center text-xs text-white/90 backdrop-blur-sm">
                {t('journeyMap.prototypeNotice')}
              </p>
            </div>

            {/* Interactive Map Canvas */}
            <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden">
              <img
                src={mapBg}
                alt={t('hero.illustrationAlt')}
                className="h-full w-full object-cover object-center"
              />
              {/* Subtle overlay tint to keep markers popping sharply */}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#07264a]/10" />

              {/* Curved dashed route SVG connecting all 5 stages */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
                <path
                  d="M 16 58 Q 25 65 33 67 Q 42 70 51 68 Q 60 66 68 61 Q 76 55 84 48"
                  fill="none"
                  stroke="rgba(255,255,255,0.92)"
                  strokeWidth="0.7"
                  strokeDasharray="2.2 2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Dynamic wooden sailing ship indicator moving along active stage */}
              <motion.div
                animate={{ left: `${active.leftPct}%`, top: `${active.topPct - 11}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                aria-hidden
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#f06e22] text-white shadow-[0_0_20px_rgba(240,110,34,0.8)] ring-2 ring-white">
                  <Ship className="size-4.5" />
                </span>
              </motion.div>

              {/* 5 Interactive Milestone Markers */}
              {stops.map((stop, idx) => {
                const Icon = stop.icon
                const isSelected = idx === activeIndex
                const isDone = completed.includes(stop.id)
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => selectStop(idx)}
                    style={{ left: `${stop.leftPct}%`, top: `${stop.topPct}%` }}
                    aria-label={stop.title[lang]}
                    aria-pressed={isSelected}
                    className={cn(
                      'absolute z-20 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 shadow-lg transition-all duration-200 hover:scale-115 sm:size-12',
                      isSelected
                        ? 'scale-115 border-white bg-[#f06e22] text-white ring-4 ring-white/50'
                        : isDone
                          ? 'border-white bg-white text-[#123b5d]'
                          : 'border-white/90 bg-[#0d3a6b] text-white',
                    )}
                  >
                    <Icon className="size-4.5 sm:size-5" aria-hidden />
                    <span className="sr-only">{stop.number}</span>
                  </button>
                )
              })}
            </div>

            {/* Bottom Progress Bar (grs9 reference layout) */}
            <div className="bg-[#0a2342] px-5 py-4 text-white">
              <div className="flex items-center justify-between gap-2 text-xs font-bold sm:text-sm">
                <span>{t('journeyMap.stageLabel', { current: activeIndex + 1, total: stops.length })}</span>
                <span className="text-[#7edcd4]">
                  {t('journeyMap.completedLabel', { done: completed.length, total: stops.length })}
                </span>
              </div>
              <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#48b8b0] to-[#7edcd4] transition-all duration-500"
                  style={{ width: `${(completed.length / stops.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Rich Educational Information Panel */}
          <aside className="flex flex-col rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lift sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-terracotta/12 px-3 py-1 text-xs font-extrabold tracking-wider text-terracotta uppercase">
                {t('journeyMap.stageBadge', { number: active.number })}
              </span>
              <button
                type="button"
                onClick={() => toggleCompleted(active.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors',
                  completed.includes(active.id)
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-sand-light text-navy hover:bg-sand',
                )}
              >
                <CheckCircle2 className="size-3.5" aria-hidden />
                {completed.includes(active.id) ? t('journeyMap.markedDone') : t('journeyMap.markDone')}
              </button>
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-navy sm:text-3xl">{active.title[lang]}</h2>
            <p className="mt-1 text-xs font-medium text-ink/55">{active.coordsNote}</p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed">
              <div className="rounded-2xl bg-sea/8 p-4">
                <p className="text-xs font-extrabold tracking-wider text-sea uppercase">{t('journeyMap.historyLabel')}</p>
                <p className="mt-1 text-ink">{active.history[lang]}</p>
              </div>
              <div className="rounded-2xl bg-terracotta/10 p-4">
                <p className="text-xs font-extrabold tracking-wider text-terracotta uppercase">{t('journeyMap.mythLabel')}</p>
                <p className="mt-1 text-ink">{active.myth[lang]}</p>
              </div>
              <div className="rounded-2xl bg-sand-light/70 p-4">
                <p className="text-xs font-extrabold tracking-wider text-navy uppercase">{t('journeyMap.funFactLabel')}</p>
                <p className="mt-1 text-ink/85">{active.funFact[lang]}</p>
              </div>
              <div className="rounded-2xl border border-dashed border-navy/20 p-4">
                <p className="text-xs font-extrabold tracking-wider text-ink/60 uppercase">{t('journeyMap.questionLabel')}</p>
                <p className="mt-1 font-medium text-navy italic">“{active.question[lang]}”</p>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 pt-6">
              <Button variant="outline" size="sm" disabled={activeIndex === 0} onClick={() => selectStop(Math.max(0, activeIndex - 1))}>
                <ChevronLeft className="size-4" aria-hidden /> {t('journeyMap.prev')}
              </Button>
              <Button size="sm" disabled={activeIndex === stops.length - 1} onClick={() => selectStop(Math.min(stops.length - 1, activeIndex + 1))}>
                {t('journeyMap.next')} <ChevronRight className="size-4" aria-hidden />
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </>
  )
}
