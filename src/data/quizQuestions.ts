import type { LanguageCode } from '../types'

export type QuizCategory = 'history' | 'mythology' | 'geography' | 'culture' | 'project' | 'discoveries'
export type QuizDifficulty = 'beginner' | 'intermediate' | 'advanced'
export type QuizQuestionType = 'multiple_choice' | 'true_false'

export interface QuizQuestion {
  id: string
  category: QuizCategory
  difficulty: QuizDifficulty
  type: QuizQuestionType
  prompt: Record<LanguageCode, string>
  options: Record<LanguageCode, string[]>
  correctIndex: number
  explanation: Record<LanguageCode, string>
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q-troy-location',
    category: 'geography',
    difficulty: 'beginner',
    type: 'multiple_choice',
    prompt: {
      en: 'Near which famous strait is the ancient city of Troy located?',
      it: 'Vicino a quale famoso stretto si trova l’antica città di Troia?',
      tr: 'Antik Truva kenti hangi ünlü boğazın yakınında yer alır?',
      es: '¿Cerca de qué famoso estrecho se encuentra la antigua ciudad de Troya?',
    },
    options: {
      en: ['The Dardanelles (Çanakkale Strait)', 'The Strait of Gibraltar', 'The English Channel', 'The Panama Canal'],
      it: ['I Dardanelli (Stretto di Çanakkale)', 'Lo Stretto di Gibilterra', 'La Manica', 'Il Canale di Panama'],
      tr: ['Çanakkale Boğazı (Dardanelles)', 'Cebelitarık Boğazı', 'Manş Denizi', 'Panama Kanalı'],
      es: ['Los Dardanelos (Estrecho de Çanakkale)', 'El Estrecho de Gibraltar', 'El Canal de la Mancha', 'El Canal de Panamá'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Ancient Troy (Hisarlık) stands in northwestern Türkiye overlooking the Dardanelles, linking the Aegean Sea and the Sea of Marmara.',
      it: 'L’antica Troia (Hisarlık) sorge nel nord-ovest della Turchia, affacciata sui Dardanelli.',
      tr: 'Antik Truva (Hisarlık), Ege Denizi ile Marmara Denizi’ni birbirine bağlayan Çanakkale Boğazı’na hakim konumdadır.',
      es: 'La antigua Troya (Hisarlık) se sitúa en el noroeste de Turquía, junto a los Dardanelos.',
    },
  },
  {
    id: 'q-partenope-city',
    category: 'mythology',
    difficulty: 'beginner',
    type: 'multiple_choice',
    prompt: {
      en: 'Which Italian city is linked by legend to the Siren Partenope?',
      it: 'Quale città italiana è legata dalla leggenda alla Sirena Partenope?',
      tr: 'Efsaneye göre Siren Partenope hangi İtalyan şehriyle özdeşleştirilir?',
      es: '¿Qué ciudad italiana está vinculada por la leyenda a la sirena Parténope?',
    },
    options: {
      en: ['Naples', 'Milan', 'Turin', 'Bologna'],
      it: ['Napoli', 'Milano', 'Torino', 'Bologna'],
      tr: ['Napoli', 'Milano', 'Torino', 'Bologna'],
      es: ['Nápoles', 'Milán', 'Turín', 'Bolonia'],
    },
    correctIndex: 0,
    explanation: {
      en: 'According to ancient legend, the Siren Partenope washed ashore in the Gulf of Naples, giving the early Greek settlement its poetic name.',
      it: 'Secondo il mito, la sirena Partenope giunse nel Golfo di Napoli, dando il nome poetico all’antico insediamento greco.',
      tr: 'Antik efsaneye göre Siren Partenope’nin Napoli Körfezi kıyısına vurmasıyla bu ilk Yunan yerleşimi Partenope adını almıştır.',
      es: 'Según la leyenda, la sirena Parténope llegó al Golfo de Nápoles, dando nombre al antiguo asentamiento griego.',
    },
  },
  {
    id: 'q-trojan-horse',
    category: 'mythology',
    difficulty: 'beginner',
    type: 'multiple_choice',
    prompt: {
      en: 'Which Greek hero is famous for planning the clever trick of the Wooden Trojan Horse?',
      it: 'Quale eroe greco è famoso per aver ideato l’inganno del Cavallo di Troia?',
      tr: 'Tahta Truva Atı fikrini geliştirmesiyle tanınan kahraman kimdir?',
      es: '¿Qué héroe griego es famoso por idear el Caballo de Troya?',
    },
    options: {
      en: ['Ulysses (Odysseus)', 'Hercules', 'Perseus', 'Jason'],
      it: ['Ulisse (Odisseo)', 'Eracle', 'Perseo', 'Giasone'],
      tr: ['Ulysses (Odysseus)', 'Herkül', 'Perseus', 'İason'],
      es: ['Ulises (Odiseo)', 'Hércules', 'Perseo', 'Jasón'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Ulysses (Odysseus in Greek) is celebrated in the Odyssey and the Epic Cycle for his intelligence and the Wooden Horse stratagem.',
      it: 'Ulisse (Odisseo in greco) è celebre per la sua astuzia e lo stratagemma del Cavallo di legno.',
      tr: 'Ulysses (Yunanca Odysseus), zekası ve Truva Atı stratejisiyle ünlüdür.',
      es: 'Ulises (Odiseo en griego) es célebre por su ingenio y la estrategia del Caballo de madera.',
    },
  },
  {
    id: 'q-project-languages',
    category: 'project',
    difficulty: 'beginner',
    type: 'multiple_choice',
    prompt: {
      en: 'Which four languages are used together in our eTwinning project?',
      it: 'Quali quattro lingue sono usate insieme nel nostro progetto eTwinning?',
      tr: 'eTwinning projemizde hangi dört dil bir arada kullanılmaktadır?',
      es: '¿Qué cuatro idiomas se usan juntos en nuestro proyecto eTwinning?',
    },
    options: {
      en: ['English, Italian, Turkish, Spanish', 'English, French, German, Italian', 'Turkish, Greek, Arabic, English', 'Spanish, Portuguese, Italian, Latin'],
      it: ['Inglese, Italiano, Turco, Spagnolo', 'Inglese, Francese, Tedesco, Italiano', 'Turco, Greco, Arabo, Inglese', 'Spagnolo, Portoghese, Italiano, Latino'],
      tr: ['İngilizce, İtalyanca, Türkçe, İspanyolca', 'İngilizce, Fransızca, Almanca, İtalyanca', 'Türkçe, Yunanca, Arapça, İngilizce', 'İspanyolca, Portekizce, İtalyanca, Latince'],
      es: ['Inglés, Italiano, Turco, Español', 'Inglés, Francés, Alemán, Italiano', 'Turco, Griego, Árabe, Inglés', 'Español, Portugués, Italiano, Latín'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Students and teachers collaborate in English, Italian, Turkish, and Spanish throughout the five project phases.',
      it: 'Studenti e docenti collaborano in inglese, italiano, turco e spagnolo lungo le cinque fasi.',
      tr: 'Öğrenciler ve öğretmenler beş proje aşaması boyunca İngilizce, İtalyanca, Türkçe ve İspanyolca dillerinde iş birliği yapar.',
      es: 'Estudiantes y docentes colaboran en inglés, italiano, turco y español durante las cinco fases.',
    },
  },
  {
    id: 'q-troy-unesco',
    category: 'history',
    difficulty: 'intermediate',
    type: 'true_false',
    prompt: {
      en: 'True or False: The Archaeological Site of Troy is listed as a UNESCO World Heritage Site.',
      it: 'Vero o Falso: Il sito archeologico di Troia è patrimonio mondiale UNESCO.',
      tr: 'Doğru mu Yanlış mı: Truva Antik Kenti UNESCO Dünya Mirası Listesi’ndedir.',
      es: 'Verdadero o Falso: El sitio arqueológico de Troya es Patrimonio de la Humanidad por la UNESCO.',
    },
    options: {
      en: ['True', 'False'],
      it: ['Vero', 'Falso'],
      tr: ['Doğru', 'Yanlış'],
      es: ['Verdadero', 'Falso'],
    },
    correctIndex: 0,
    explanation: {
      en: 'True! Troy was inscribed on the UNESCO World Heritage List in 1998 for its 4,000 years of layered archaeological history.',
      it: 'Vero! Troia è stata inserita nella lista UNESCO nel 1998 per i suoi 4.000 anni di storia.',
      tr: 'Doğru! Truva, 4.000 yıllık katmanlı arkeolojik tarihi nedeniyle 1998 yılında UNESCO Dünya Mirası Listesi’ne alınmıştır.',
      es: '¡Verdadero! Troya fue inscrita en la lista de la UNESCO en 1998 por sus 4.000 años de historia.',
    },
  },
  {
    id: 'q-naples-vesuvius',
    category: 'geography',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    prompt: {
      en: 'Which famous volcano overlooks the Gulf of Naples?',
      it: 'Quale famoso vulcano domina il Golfo di Napoli?',
      tr: 'Napoli Körfezi’ne hakim olan ünlü yanardağ hangisidir?',
      es: '¿Qué famoso volcán domina el Golfo de Nápoles?',
    },
    options: {
      en: ['Mount Vesuvius', 'Mount Etna', 'Stromboli', 'Mount Olympus'],
      it: ['Monte Vesuvio', 'Etna', 'Stromboli', 'Monte Olimpo'],
      tr: ['Vezüv Yanardağı', 'Etna Yanardağı', 'Stromboli', 'Olimpos Dağı'],
      es: ['Monte Vesubio', 'Monte Etna', 'Strómboli', 'Monte Olimpo'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Mount Vesuvius rises beside the Gulf of Naples and is famous for shaping the region’s history and volcanic soil.',
      it: 'Il Vesuvio si erge accanto al Golfo di Napoli e ha segnato la storia della regione.',
      tr: 'Vezüv Yanardağı Napoli Körfezi kıyısında yükselir ve bölgenin tarihine damgasını vurmuştur.',
      es: 'El Monte Vesubio se eleva junto al Golfo de Nápoles y marcó la historia de la región.',
    },
  },
  {
    id: 'q-med-sea-meaning',
    category: 'culture',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    prompt: {
      en: 'What does the name "Mediterranean" literally mean from Latin roots?',
      it: 'Cosa significa letteralmente il nome "Mediterraneo" dal latino?',
      tr: 'Latince kökenli "Akdeniz / Mediterranean" kelimesi tam olarak ne anlama gelir?',
      es: '¿Qué significa literalmente el nombre "Mediterráneo" en latín?',
    },
    options: {
      en: ['In the middle of lands', 'Sea of golden waves', 'Northern ice bay', 'Island of winds'],
      it: ['In mezzo alle terre', 'Mare delle onde d’oro', 'Baia del ghiaccio', 'Isola dei venti'],
      tr: ['Karaların ortasındaki deniz', 'Altın dalgalar denizi', 'Kuzey buz körfezi', 'Rüzgarlar adası'],
      es: ['En medio de las tierras', 'Mar de olas doradas', 'Bahía de hielo', 'Isla de los vientos'],
    },
    correctIndex: 0,
    explanation: {
      en: 'From Latin "medius" (middle) and "terra" (land) — a shared sea connecting Europe, Asia, and Africa.',
      it: 'Dal latino "medius" (mezzo) e "terra" — un mare condiviso tra Europa, Asia e Africa.',
      tr: 'Latince "medius" (orta) ve "terra" (kara) sözcüklerinden gelir; Avrupa, Asya ve Afrika’yı birbirine bağlar.',
      es: 'Del latín "medius" (medio) y "terra" (tierra): un mar que une Europa, Asia y África.',
    },
  },
  {
    id: 'q-homer-epics',
    category: 'discoveries',
    difficulty: 'advanced',
    type: 'multiple_choice',
    prompt: {
      en: 'Which two ancient Greek epic poems tell the stories of the Trojan War and Ulysses’ long return?',
      it: 'Quali due poemi epici greci raccontano la guerra di Troia e il ritorno di Ulisse?',
      tr: 'Truva Savaşı’nı ve Ulysses’in eve dönüş yolculuğunu anlatan iki antik destan hangisidir?',
      es: '¿Qué dos poemas épicos griegos narran la guerra de Troya y el regreso de Ulises?',
    },
    options: {
      en: ['The Iliad and The Odyssey', 'The Aeneid and Metamorphoses', 'Antigone and Oedipus', 'Beowulf and Gilgamesh'],
      it: ['Iliade e Odissea', 'Eneide e Metamorfosi', 'Antigone e Edipo', 'Beowulf e Gilgamesh'],
      tr: ['İlyada ve Odysseia', 'Aeneis ve Dönüşümler', 'Antigone ve Oidipus', 'Beowulf ve Gılgamış'],
      es: ['La Ilíada y La Odisea', 'La Eneida y Metamorfosis', 'Antígona y Edipo', 'Beowulf y Gilgamesh'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Attributed to Homer, The Iliad focuses on the Trojan War while The Odyssey follows Ulysses’ ten-year journey home.',
      it: 'Attribuiti a Omero, l’Iliade racconta la guerra di Troia e l’Odissea il viaggio di Ulisse.',
      tr: 'Homeros’a atfedilen İlyada Truva Savaşı’nı, Odysseia ise Ulysses’in 10 yıllık dönüş yolculuğunu anlatır.',
      es: 'Atribuidos a Homero, la Ilíada narra la guerra de Troya y la Odisea el regreso de Ulises.',
    },
  },
  {
    id: 'q-heinrich-layers',
    category: 'history',
    difficulty: 'advanced',
    type: 'true_false',
    prompt: {
      en: 'True or False: Archaeologists discovered multiple stacked cities (Troy I to IX) at Hisarlık.',
      it: 'Vero o Falso: Gli archeologi hanno scoperto più città sovrapposte (Troia I–IX) a Hisarlık.',
      tr: 'Doğru mu Yanlış mı: Arkeologlar Hisarlık’ta üst üste kurulmuş birden fazla Truva katmanı (Truva I–IX) bulmuştur.',
      es: 'Verdadero o Falso: Los arqueólogos hallaron varias ciudades superpuestas (Troya I–IX) en Hisarlık.',
    },
    options: {
      en: ['True', 'False'],
      it: ['Vero', 'Falso'],
      tr: ['Doğru', 'Yanlış'],
      es: ['Verdadero', 'Falso'],
    },
    correctIndex: 0,
    explanation: {
      en: 'True! Excavations revealed nine major settlement layers spanning from the Early Bronze Age to the Roman era.',
      it: 'Vero! Gli scavi hanno rivelato nove principali strati abitativi dall’Età del Bronzo all’epoca romana.',
      tr: 'Doğru! Kazılarda Erken Tunç Çağı’ndan Roma dönemine uzanan dokuz ana yerleşim katmanı ortaya çıkarılmıştır.',
      es: '¡Verdadero! Las excavaciones revelaron nueve capas principales desde la Edad del Bronce hasta Roma.',
    },
  },
  {
    id: 'q-project-partners',
    category: 'project',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    prompt: {
      en: 'How many partner schools collaborate across Türkiye and Italy in this project?',
      it: 'Quante scuole partner collaborano tra Turchia e Italia in questo progetto?',
      tr: 'Bu projede Türkiye ve İtalya’dan toplam kaç ortak okul iş birliği yapmaktadır?',
      es: '¿Cuántas escuelas socias colaboran entre Turquía e Italia en este proyecto?',
    },
    options: {
      en: ['5 partner schools', '2 partner schools', '8 partner schools', '10 partner schools'],
      it: ['5 scuole partner', '2 scuole partner', '8 scuole partner', '10 scuole partner'],
      tr: ['5 ortak okul', '2 ortak okul', '8 ortak okul', '10 ortak okul'],
      es: ['5 escuelas socias', '2 escuelas socias', '8 escuelas socias', '10 escuelas socias'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Three schools in Türkiye and two schools in Italy collaborate together as confirmed partner institutions.',
      it: 'Tre scuole in Turchia e due scuole in Italia collaborano insieme come partner ufficiali.',
      tr: 'Türkiye’den üç ve İtalya’dan iki okul olmak üzere toplam beş ortak okul projede yer almaktadır.',
      es: 'Tres escuelas de Turquía y dos de Italia colaboran como instituciones socias confirmadas.',
    },
  },
]
