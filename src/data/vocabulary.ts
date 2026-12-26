import type { LanguageCode } from '../types'

export type VocabCategory = 'basics' | 'school' | 'sea' | 'food' | 'kindness'

export interface VocabEntry {
  word: string
  pronunciation: string
  category: VocabCategory
  meanings: Record<LanguageCode, string>
  example: string
}

export const everydayVocabulary: Record<LanguageCode, VocabEntry[]> = {
  en: [
    {
      word: 'Could you repeat that?',
      pronunciation: 'kud yoo ri-PEET that',
      category: 'basics',
      meanings: {
        en: 'Polite way to ask someone to say something again',
        it: 'Puoi ripeterlo, per favore?',
        tr: 'Tekrar edebilir misiniz?',
        es: '¿Puedes repetir eso?',
      },
      example: 'Excuse me, could you repeat that slowly?',
    },
    {
      word: 'Notebook & pencil',
      pronunciation: 'NOHT-buk and PEN-sil',
      category: 'school',
      meanings: {
        en: 'Essential tools for writing notes in class',
        it: 'Quaderno e matita',
        tr: 'Defter ve kurşun kalem',
        es: 'Cuaderno y lápiz',
      },
      example: 'Please open your notebook for our map activity.',
    },
    {
      word: 'Compass',
      pronunciation: 'KUM-pus',
      category: 'sea',
      meanings: {
        en: 'Instrument that shows north, south, east, and west',
        it: 'Bussola',
        tr: 'Pusula',
        es: 'Brújula',
      },
      example: 'Sailors use a compass to cross the Mediterranean.',
    },
    {
      word: 'Fresh bread',
      pronunciation: 'fresh bred',
      category: 'food',
      meanings: {
        en: 'Warm baked bread shared at the table',
        it: 'Pane fresco',
        tr: 'Taze ekmek',
        es: 'Pan fresco',
      },
      example: 'We shared fresh bread and olive oil after class.',
    },
    {
      word: 'Great teamwork!',
      pronunciation: 'grayt TEEM-wurk',
      category: 'kindness',
      meanings: {
        en: 'Praise for collaborating well together',
        it: 'Ottimo lavoro di squadra!',
        tr: 'Harika takım çalışması!',
        es: '¡Gran trabajo en equipo!',
      },
      example: 'Great teamwork on the Trojan Horse storyboard!',
    },
  ],
  it: [
    {
      word: 'Come si dice?',
      pronunciation: 'KO-meh see DEE-cheh',
      category: 'basics',
      meanings: {
        en: 'How do you say it?',
        it: 'Domanda utile per imparare parole nuove',
        tr: 'Bu nasıl söylenir?',
        es: '¿Cómo se dice?',
      },
      example: 'Come si dice "mare" in turco?',
    },
    {
      word: 'Biblioteca',
      pronunciation: 'bee-blee-oh-TEH-kah',
      category: 'school',
      meanings: {
        en: 'Library',
        it: 'Luogo dove si leggono e studiano libri',
        tr: 'Kütüphane',
        es: 'Biblioteca',
      },
      example: 'Andiamo in biblioteca per cercare mappe antiche.',
    },
    {
      word: 'Veliero',
      pronunciation: 'veh-LYEH-roh',
      category: 'sea',
      meanings: {
        en: 'Sailing ship',
        it: 'Nave spinta dalle vele sul mare',
        tr: 'Yelkenli gemi',
        es: 'Velero',
      },
      example: 'Il veliero attraversa il Golfo di Napoli.',
    },
    {
      word: 'Olio d’oliva',
      pronunciation: 'OH-lyoh doh-LEE-vah',
      category: 'food',
      meanings: {
        en: 'Olive oil',
        it: 'Ingrediente tipico della dieta mediterranea',
        tr: 'Zeytinyağı',
        es: 'Aceite de oliva',
      },
      example: 'A Napoli usiamo olio d’oliva sulla pizza.',
    },
    {
      word: 'Grazie mille!',
      pronunciation: 'GRAH-tsyeh MEEL-leh',
      category: 'kindness',
      meanings: {
        en: 'Thank you very much!',
        it: 'Modo caloroso per ringraziare un amico',
        tr: 'Çok teşekkür ederim!',
        es: '¡Muchas gracias!',
      },
      example: 'Grazie mille per la vostra cartolina da Çerkezköy!',
    },
  ],
  tr: [
    {
      word: 'Ne demek?',
      pronunciation: 'neh deh-MEHK',
      category: 'basics',
      meanings: {
        en: 'What does it mean?',
        it: 'Cosa significa?',
        tr: 'Bir kelimenin anlamını sormak için kullanılır',
        es: '¿Qué significa?',
      },
      example: '"Partenope" ne demek?',
    },
    {
      word: 'Harita',
      pronunciation: 'hah-ree-TAH',
      category: 'school',
      meanings: {
        en: 'Map',
        it: 'Mappa',
        tr: 'Ülkeleri ve denizleri gösteren çizim',
        es: 'Mapa',
      },
      example: 'Sınıfta Akdeniz haritasını inceledik.',
    },
    {
      word: 'Deniz feneri',
      pronunciation: 'deh-NEEZ feh-neh-REE',
      category: 'sea',
      meanings: {
        en: 'Lighthouse',
        it: 'Faro',
        tr: 'Gemilere yol gösteren ışıklı kule',
        es: 'Faro',
      },
      example: 'Çanakkale kıyısında güzel bir deniz feneri var.',
    },
    {
      word: 'Çay saati',
      pronunciation: 'chigh sah-ah-TEE',
      category: 'food',
      meanings: {
        en: 'Tea time',
        it: 'Momento del tè',
        tr: 'Aile ve arkadaşlarla sohbet edilen çay molası',
        es: 'Hora del té',
      },
      example: 'Misafirlerle birlikte çay saati yaptık.',
    },
    {
      word: 'Eline sağlık',
      pronunciation: 'eh-lee-NEH sah-LUK',
      category: 'kindness',
      meanings: {
        en: 'Thank you for making/doing this (bless your hands)',
        it: 'Complimenti per il tuo lavoro / per il cibo',
        tr: 'Emek veren birine teşekkür etme sözü',
        es: '¡Buen trabajo / gracias por prepararlo!',
      },
      example: 'Truva atı maketi harika olmuş, eline sağlık!',
    },
  ],
  es: [
    {
      word: '¿Puedes ayudarme?',
      pronunciation: 'PWEH-dehs ah-yoo-DAR-meh',
      category: 'basics',
      meanings: {
        en: 'Can you help me?',
        it: 'Puoi aiutarmi?',
        tr: 'Bana yardım edebilir misin?',
        es: 'Frase amable para pedir apoyo',
      },
      example: 'Por favor, ¿puedes ayudarme con esta palabra?',
    },
    {
      word: 'Diccionario',
      pronunciation: 'deek-syoh-NAH-ryoh',
      category: 'school',
      meanings: {
        en: 'Dictionary',
        it: 'Dizionario',
        tr: 'Sözlük',
        es: 'Libro con el significado de las palabras',
      },
      example: 'Creamos un diccionario en cuatro idiomas.',
    },
    {
      word: 'Horizonte',
      pronunciation: 'oh-ree-ZOHN-teh',
      category: 'sea',
      meanings: {
        en: 'Horizon',
        it: 'Orizzonte',
        tr: 'Ufuk çizgisi',
        es: 'Línea donde el mar parece unirse al cielo',
      },
      example: 'El sol brilla sobre el horizonte del Mediterráneo.',
    },
    {
      word: 'Naranja fresca',
      pronunciation: 'nah-RAHN-hah FREHS-kah',
      category: 'food',
      meanings: {
        en: 'Fresh orange',
        it: 'Arancia fresca',
        tr: 'Taze portakal',
        es: 'Fruta típica de la costa mediterránea',
      },
      example: 'En el almuerzo compartimos naranja fresca.',
    },
    {
      word: '¡Buen viaje!',
      pronunciation: 'bwehn BYAH-heh',
      category: 'kindness',
      meanings: {
        en: 'Have a good journey!',
        it: 'Buon viaggio!',
        tr: 'İyi yolculuklar!',
        es: 'Deseo amable para quien empieza un camino',
      },
      example: '¡Buen viaje a todos los jóvenes exploradores!',
    },
  ],
}
