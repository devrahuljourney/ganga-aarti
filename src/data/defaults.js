const unsplash = (id, w = 1200, h = 1500) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`;

export const defaults = {
  brand: ['काशी ज्योत', 'Kashi Jyot'],
  brandFull: ['काशी ज्योत इवेंट्स', 'Kashi Jyot Events'],
  contact: {
    phone: '+91 00000 00000',
    whatsapp: '',
    email: '',
    instagram: '',
    youtube: '',
    city: ['वाराणसी, उत्तर प्रदेश', 'Varanasi, Uttar Pradesh']
  },
  ui: {
    nav: [
      { href: '#ritual', label: ['आरती विधि', 'The Ritual'] },
      { href: '#occasions', label: ['अवसर', 'Occasions'] },
      { href: '#pandit', label: ['पंडित जी', 'Our Pandit'] },
      { href: '#moments', label: ['झलकियाँ', 'Moments'] }
    ],
    plan: ['आयोजन बुक करें', 'Book the Aarti'],
    call: ['कॉल करें', 'Call us'],
    whatsapp: ['व्हाट्सऐप', 'WhatsApp'],
    sound: ['घंटनाद', 'Temple bell'],
    scroll: ['नीचे चलिए', 'Scroll'],
    skip: ['आगे बढ़ें', 'Skip'],
    light: ['दीप प्रज्वलन', 'Lighting the diya'],
    menu: ['मेन्यू', 'Menu'],
    close: ['बंद करें', 'Close']
  },
  hero: {
    eyebrow: ['काशी की परंपरा • आपके शहर में', 'A Kashi tradition • In your city'],
    title: ['काशी की गंगा आरती', 'Kashi’s Ganga Aarti'],
    title2: ['आपके आयोजन में', 'at your celebration'],
    sub: ['विवाह, गृह प्रवेश, जन्मदिन और कथा के लिए काशी की प्रशिक्षित पंडित टीम। वही दीप, वही शंख, वही श्रद्धा।', 'A trained pandit team from Kashi for weddings, housewarmings, birthdays and kathas. The same lamps, the same conch, the same devotion.'],
    video: '/media/wedding.mp4',
    poster: '/media/wedding.jpg'
  },
  promise: {
    left: ['घाट से,', 'From the ghat,'],
    right: ['आपके आँगन तक', 'to your courtyard']
  },
  chant: [
    ['धूप', 'Dhoop'], ['दीप', 'Deep'], ['कपूर', 'Kapoor'], ['पुष्पांजलि', 'Pushpanjali'], ['शंखनाद', 'Shankhnaad'], ['घंटनाद', 'Ghantnaad'], ['हर हर गंगे', 'Har Har Gange']
  ],
  ritual: {
    eyebrow: ['आरती विधि', 'The Ritual'],
    title: ['हर घेरे में एक आशीर्वाद', 'A blessing in every circle'],
    steps: [
      { name: ['धूप आरती', 'Dhoop Aarti'], line: ['सुगंधित धूप का धुआँ पूरे वातावरण को पवित्र करता है।', 'Fragrant smoke rises and purifies the space.'] },
      { name: ['दीप आरती', 'Deep Aarti'], line: ['पीतल के झाड़ में एक साथ जलते अनगिनत दीप।', 'Countless flames rise together in one brass lamp.'] },
      { name: ['कपूर आरती', 'Kapoor Aarti'], line: ['कपूर की लौ, घंटी और शंख की एक लय पर।', 'Camphor fire, moving to one rhythm of bell and conch.'] },
      { name: ['पुष्पांजलि', 'Pushpanjali'], line: ['फूलों की वर्षा, और सबके लिए आशीर्वाद।', 'A shower of flowers, and blessings for everyone.'] }
    ]
  },
  occasions: {
    eyebrow: ['शुभ अवसर', 'Occasions'],
    title: ['किस शुभ अवसर के लिए?', 'What are we celebrating?'],
    ask: ['इसके लिए पूछें', 'Ask about this'],
    items: [
      { id: 'wedding', name: ['विवाह', 'Wedding'], line: ['जयमाला के समय मंच पर भव्य आरती', 'A grand aarti on stage around the varmala'], image: '/media/stage.jpg', video: '/media/wedding.mp4' },
      { id: 'home', name: ['गृह प्रवेश', 'Housewarming'], line: ['नए घर की पहली शुभ संध्या', 'The first blessed evening in a new home'], image: unsplash('1680491026542-a99730a0e235'), video: '' },
      { id: 'birthday', name: ['जन्मदिन', 'Birthday'], line: ['आशीर्वाद और दीपों के साथ', 'Blessings by lamplight'], image: unsplash('1577083753695-e010191bacb5'), video: '' },
      { id: 'katha', name: ['कथा और उत्सव', 'Katha & Festivals'], line: ['मंदिर, सोसाइटी और सार्वजनिक आयोजन', 'Temples, societies and public events'], image: '/media/street.jpg', video: '/media/street.mp4' }
    ]
  },
  lead: {
    eyebrow: ['आरती के आगे', 'Leading the aarti'],
    title: ['हमारे मुख्य पंडित जी', 'Our lead pandit'],
    a: ['हर आयोजन में आरती का नेतृत्व हमारे मुख्य पंडित जी करते हैं। साथ में प्रशिक्षित टीम, एक पोशाक और एक लय।', 'Our lead pandit guides the aarti at every event, with a trained team moving in one costume and one rhythm.'],
    b: ['शुल्क, सामग्री और मंच की बात फ़ोन पर होती है, ताकि सब कुछ आपके आयोजन के अनुसार तय हो।', 'We settle cost, materials and the stage on a call, so everything suits your event.'],
    quote: ['आरती केवल देखी नहीं जाती, पूरा परिवार उसे जीता है।', 'An aarti is not only watched. A whole family lives it.'],
    image: '/media/pandit.jpg'
  },
  moments: {
    eyebrow: ['झलकियाँ', 'Moments'],
    title: ['हमारे आयोजनों से कुछ पल', 'Moments from our events'],
    items: [
      { type: 'video', src: '/media/wedding.mp4', poster: '/media/wedding.jpg', caption: ['विवाह मंच पर आरती', 'Aarti on a wedding stage'] },
      { type: 'image', src: '/media/pandit.jpg', poster: '', caption: ['धूप आरती', 'Dhoop aarti'] },
      { type: 'video', src: '/media/petals.mp4', poster: '', caption: ['पुष्प वर्षा', 'The petal shower'] },
      { type: 'image', src: '/media/stage.jpg', poster: '', caption: ['दीप आरती', 'Deep aarti'] },
      { type: 'video', src: '/media/street.mp4', poster: '/media/street.jpg', caption: ['सार्वजनिक उत्सव', 'A public festival'] },
      { type: 'image', src: '/media/couple.jpg', poster: '', caption: ['वर वधू का आशीर्वाद', 'Blessing the couple'] }
    ]
  },
  enquiry: {
    eyebrow: ['बुकिंग', 'Booking'],
    title: ['अपने आयोजन के बारे में बताइए', 'Tell us about your event'],
    sub: ['तारीख और शहर भेज दीजिए। हम फ़ोन करके बाकी सब समझ लेंगे।', 'Send the date and city. We will call you and work out the rest.'],
    teams: [3, 5, 7, 11],
    background: '/media/petals.mp4',
    send: ['पूछताछ भेजें', 'Send enquiry'],
    sending: ['भेज रहे हैं…', 'Sending…'],
    done: ['आपकी पूछताछ हमें मिल गई', 'We have your enquiry'],
    doneSub: ['हम जल्द ही आपको फ़ोन करेंगे। हर हर गंगे।', 'We will call you shortly. Har Har Gange.'],
    again: ['एक और पूछताछ', 'Send another'],
    fail: ['अभी भेज नहीं पाए। कृपया सीधे कॉल करें।', 'Could not send right now. Please call us directly.'],
    fields: {
      occasion: ['अवसर', 'Occasion'],
      team: ['पंडित टीम', 'Pandit team'],
      teamUnsure: ['अभी तय नहीं', 'Not sure yet'],
      pandits: ['पंडित', 'pandits'],
      date: ['तारीख', 'Event date'],
      city: ['शहर', 'City'],
      name: ['आपका नाम', 'Your name'],
      phone: ['मोबाइल नंबर', 'Mobile number'],
      message: ['कुछ और बताना चाहें', 'Anything else'],
      optional: ['वैकल्पिक', 'optional']
    }
  },
  footer: {
    blessing: ['हर हर गंगे', 'Har Har Gange'],
    line: ['काशी से, श्रद्धा के साथ', 'From Kashi, with devotion'],
    sample: ['नमूना नंबर', 'Sample number']
  }
};

export const isPlainObject = v => v && typeof v === 'object' && !Array.isArray(v);

export function deepMerge(base, over) {
  if (over === undefined || over === null) return base;
  if (!isPlainObject(base) || !isPlainObject(over)) return over;
  const out = { ...base };
  for (const key of Object.keys(over)) out[key] = deepMerge(base[key], over[key]);
  return out;
}
