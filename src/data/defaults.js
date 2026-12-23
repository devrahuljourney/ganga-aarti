const stock = (id, w = 1600, h = 1100) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`;

const IMG = {
  ghatNight: stock('1792319847612-2d3444e073fc'),
  fireRitual: stock('1764173517657-0e7d94d94a4b'),
  tieredLamp: stock('1757308530438-4e2340a6475f', 1200, 1500),
  river: stock('1767278604489-22b48924ca2a', 2000, 1200),
  kalash: stock('1680491026542-a99730a0e235', 1200, 1500),
  thali: stock('1577083753695-e010191bacb5', 1200, 1500)
};

export const defaults = {
  brand: ['काशी ज्योत', 'Kashi Jyot'],
  brandFull: ['काशी ज्योत इवेंट्स', 'Kashi Jyot Events'],
  tagline: ['काशी की गंगा आरती, आपके आयोजन में', 'Kashi’s Ganga Aarti, at your celebration'],

  contact: {
    phone: '+91 00000 00000',
    whatsapp: '',
    email: 'namaste@kashijyotevents.com',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    city: ['वाराणसी, उत्तर प्रदेश', 'Varanasi, Uttar Pradesh'],
    hours: ['प्रतिदिन, सुबह 8 से रात 9 बजे तक', 'Every day, 8 am to 9 pm'],
    promise: ['हम 2 घंटे के भीतर फ़ोन करते हैं', 'We call back within 2 hours'],
    sample: true
  },

  ui: {
    nav: [
      { to: '/ceremonies', label: ['अनुष्ठान', 'Ceremonies'] },
      { to: '/team', label: ['हमारी टीम', 'Our Team'] },
      { to: '/gallery', label: ['झलकियाँ', 'Gallery'] },
      { to: '/contact', label: ['संपर्क', 'Contact'] }
    ],
    book: ['आरती बुक करें', 'Book the Aarti'],
    call: ['कॉल करें', 'Call us'],
    whatsapp: ['व्हाट्सऐप करें', 'WhatsApp us'],
    explore: ['अनुष्ठान देखें', 'View ceremonies'],
    readMore: ['और जानें', 'Learn more'],
    viewAll: ['सभी देखें', 'View all'],
    menu: ['मेन्यू', 'Menu'],
    close: ['बंद करें', 'Close'],
    skip: ['आगे बढ़ें', 'Skip'],
    sample: ['नमूना सामग्री', 'Sample content'],
    back: ['वापस', 'Back'],
    notFound: ['यह पृष्ठ नहीं मिला', 'This page could not be found'],
    home: ['मुखपृष्ठ', 'Home']
  },

  notice: {
    show: true,
    text: ['विवाह सीज़न 2027 की बुकिंग शुरू', 'Bookings open for the 2027 wedding season']
  },

  hero: {
    eyebrow: ['काशी की परंपरा · आपके शहर में', 'A Kashi tradition · In your city'],
    title: ['काशी की गंगा आरती,', 'Kashi’s Ganga Aarti,'],
    title2: ['अब आपके आँगन में।', 'now in your courtyard.'],
    sub: ['दशाश्वमेध घाट की वही विधि, वही दीप और वही शंखनाद। विवाह, गृह प्रवेश, कथा और हर शुभ अवसर पर, देश के किसी भी शहर में।', 'The same rite, lamps and conch as Dashashwamedh Ghat. For weddings, housewarmings, kathas and every auspicious occasion, in any city in India.'],
    video: '/media/wedding.mp4',
    poster: '/media/wedding.jpg'
  },

  premise: {
    label: ['हमारा विश्वास', 'What we believe'],
    quote: ['गंगा आरती घाट तक सीमित नहीं है। जहाँ परिवार श्रद्धा से एकत्र होता है, वहीं काशी है। हम वही काशी आपके आँगन तक लाते हैं।', 'The Ganga Aarti was never meant to stay on the ghat. Wherever a family gathers in devotion, Kashi is there. We bring that Kashi to your courtyard.'],
    by: ['काशी ज्योत का संकल्प', 'The Kashi Jyot promise']
  },

  stats: {
    sample: true,
    items: [
      { value: 350, suffix: '+', label: ['आयोजन संपन्न', 'Ceremonies performed'] },
      { value: 60, suffix: '+', label: ['शहरों में', 'Cities served'] },
      { value: 9, suffix: '', label: ['वर्षों का अनुभव', 'Years of practice'] },
      { value: 11, suffix: '', label: ['पंडितों तक की टीम', 'Pandits in our largest team'] }
    ]
  },

  ceremonies: {
    label: ['अनुष्ठान', 'Ceremonies'],
    title: ['हर शुभ अवसर के लिए एक आरती', 'An aarti for every auspicious occasion'],
    sub: ['हर आयोजन की विधि, समय और टीम अलग होती है। अपना अवसर चुनिए।', 'Every occasion has its own rite, timing and team. Choose yours.'],
    items: [
      {
        slug: 'wedding',
        icon: 'kalash',
        name: ['विवाह गंगा आरती', 'Wedding Ganga Aarti'],
        short: ['वरमाला और फेरों के साथ मंच पर भव्य आरती', 'A grand aarti on stage around the varmala and pheras'],
        intro: ['विवाह का सबसे भावुक क्षण, गंगा आरती के साथ। वर-वधू के प्रवेश या वरमाला के समय हमारी टीम मंच पर पूरी विधि से आरती करती है, और पूरा परिवार उस आशीर्वाद में शामिल होता है।', 'The most moving moment of a wedding, held in the light of the Ganga Aarti. As the couple enters or exchanges garlands, our team performs the full rite on stage and the whole family shares in the blessing.'],
        image: '/media/stage.jpg',
        video: '/media/wedding.mp4',
        duration: ['25 से 40 मिनट', '25 to 40 minutes'],
        team: ['5, 7 या 11 पंडित', '5, 7 or 11 pandits'],
        moments: [['वर-वधू प्रवेश', 'Couple’s entry'], ['वरमाला', 'Varmala'], ['फेरों से पहले', 'Before the pheras'], ['विदाई', 'Vidaai']]
      },
      {
        slug: 'griha-pravesh',
        icon: 'kalash',
        name: ['गृह प्रवेश आरती', 'Griha Pravesh Aarti'],
        short: ['नए घर की पहली शुभ संध्या', 'The first blessed evening in a new home'],
        intro: ['नए घर में पहला दीप गंगा आरती से जले, तो घर की शुरुआत ही आशीर्वाद से होती है। पूजा के बाद आँगन या छत पर संक्षिप्त और शांत आरती।', 'When the first lamp in a new home is lit with the Ganga Aarti, the home begins with a blessing. A short, calm aarti in the courtyard or on the terrace after the puja.'],
        image: IMG.kalash,
        video: '',
        duration: ['20 से 30 मिनट', '20 to 30 minutes'],
        team: ['3 या 5 पंडित', '3 or 5 pandits'],
        moments: [['पूजा के बाद', 'After the puja'], ['संध्या आरती', 'Evening aarti']]
      },
      {
        slug: 'birthday-anniversary',
        icon: 'deepak',
        name: ['जन्मदिन और वर्षगांठ', 'Birthdays & Anniversaries'],
        short: ['बड़ों का आशीर्वाद, दीपों की रोशनी में', 'Blessings from elders, by lamplight'],
        intro: ['माता-पिता की 50वीं वर्षगांठ हो या दादी का 80वाँ जन्मदिन, केक से पहले एक आरती पूरे उत्सव को अर्थ देती है।', 'Whether it is a parents’ 50th anniversary or a grandmother’s 80th birthday, an aarti before the cake gives the whole celebration its meaning.'],
        image: IMG.thali,
        video: '',
        duration: ['20 से 30 मिनट', '20 to 30 minutes'],
        team: ['3 या 5 पंडित', '3 or 5 pandits'],
        moments: [['उत्सव की शुरुआत', 'Opening the evening'], ['आशीर्वाद', 'The blessing']]
      },
      {
        slug: 'katha-jagran',
        icon: 'shankh',
        name: ['कथा और जागरण', 'Katha & Jagran'],
        short: ['भागवत, राम कथा और जागरण का समापन', 'Closing a Bhagwat, Ram Katha or jagran'],
        intro: ['कथा के अंतिम दिन या जागरण की पूर्णाहुति पर गंगा आरती, जिसमें श्रोता भी दीप लेकर शामिल होते हैं।', 'A Ganga Aarti on the final day of a katha or at the close of a jagran, with the audience joining in with their own lamps.'],
        image: '/media/street-line.jpg',
        video: '/media/street.mp4',
        duration: ['30 से 45 मिनट', '30 to 45 minutes'],
        team: ['5 या 7 पंडित', '5 or 7 pandits'],
        moments: [['पूर्णाहुति', 'Purnahuti'], ['समापन आरती', 'Closing aarti']]
      },
      {
        slug: 'festivals',
        icon: 'deepak',
        name: ['त्योहार और उत्सव', 'Festivals'],
        short: ['नवरात्रि, गणेश उत्सव, छठ, दीपावली, देव दीपावली', 'Navratri, Ganesh Utsav, Chhath, Diwali, Dev Deepawali'],
        intro: ['पंडाल, मंदिर और घाट पर त्योहारों की भव्य आरती। बड़ी भीड़ और खुले मैदान के लिए 7 या 11 पंडितों की टीम।', 'Grand festival aartis at pandals, temples and riverbanks. For large crowds and open grounds, a team of 7 or 11 pandits.'],
        image: '/media/team-line.jpg',
        video: '/media/petals.mp4',
        duration: ['30 से 45 मिनट', '30 to 45 minutes'],
        team: ['7 या 11 पंडित', '7 or 11 pandits'],
        moments: [['संध्या आरती', 'Evening aarti'], ['विसर्जन', 'Visarjan']]
      },
      {
        slug: 'society-corporate',
        icon: 'ghanti',
        name: ['सोसाइटी और कॉर्पोरेट', 'Societies & Corporate'],
        short: ['उद्घाटन, वार्षिक उत्सव और सामुदायिक आयोजन', 'Inaugurations, annual days and community events'],
        intro: ['नए शोरूम का उद्घाटन, सोसाइटी का वार्षिक उत्सव या कंपनी का दीपावली समारोह। समय और मंच के अनुसार पूरी तरह व्यवस्थित आरती।', 'A showroom opening, a society’s annual festival or a company’s Diwali evening. An aarti planned exactly around your schedule and stage.'],
        image: IMG.tieredLamp,
        video: '',
        duration: ['20 से 40 मिनट', '20 to 40 minutes'],
        team: ['5, 7 या 11 पंडित', '5, 7 or 11 pandits'],
        moments: [['उद्घाटन', 'Inauguration'], ['मुख्य कार्यक्रम', 'Main programme']]
      }
    ]
  },

  process: {
    label: ['कैसे होता है', 'How it works'],
    title: ['पहली बातचीत से अंतिम शंखनाद तक', 'From the first call to the final conch'],
    steps: [
      { icon: 'phone', title: ['पूछताछ भेजें', 'Send an enquiry'], text: ['तारीख, शहर और अवसर बताइए। फ़ॉर्म, कॉल या व्हाट्सऐप से।', 'Tell us the date, city and occasion, by form, call or WhatsApp.'] },
      { icon: 'lotus', title: ['योजना बनाएँ', 'Plan it together'], text: ['हम फ़ोन पर मंच, समय, टीम का आकार और सामग्री तय करते हैं।', 'On a call we settle the stage, timing, team size and materials.'] },
      { icon: 'kalash', title: ['टीम पहुँचती है', 'The team arrives'], text: ['पंडित टीम पोशाक, पीतल के दीप और पूरी सामग्री के साथ समय से पहले पहुँचती है।', 'The team arrives early, in costume, with brass lamps and every material.'] },
      { icon: 'deepak', title: ['आरती संपन्न', 'The aarti begins'], text: ['पूरी विधि से गंगा आरती, और अंत में सबके लिए आशीर्वाद।', 'The full Ganga Aarti, ending with a blessing for everyone.'] }
    ]
  },

  rite: {
    label: ['आरती की विधि', 'The rite'],
    title: ['चौदह घेरे, एक आशीर्वाद', 'Fourteen circles, one blessing'],
    sub: ['शास्त्रों के अनुसार आरती दक्षिणावर्त घुमाई जाती है। हर घेरा एक अर्पण है।', 'By tradition the lamp moves clockwise. Every circle is an offering.'],
    image: '/media/pandit.jpg',
    steps: [
      { count: 4, where: ['चरणों में', 'At the feet'], text: ['चार बार चरणों में, समर्पण के भाव से।', 'Four times at the feet, in surrender.'] },
      { count: 2, where: ['नाभि पर', 'At the navel'], text: ['दो बार नाभि पर, जहाँ से सृष्टि का आरंभ है।', 'Twice at the navel, where creation begins.'] },
      { count: 1, where: ['मुख पर', 'At the face'], text: ['एक बार मुख पर, दर्शन के लिए।', 'Once at the face, for darshan.'] },
      { count: 7, where: ['सम्पूर्ण स्वरूप', 'Over the whole form'], text: ['सात बार सम्पूर्ण स्वरूप पर, पूर्ण आशीर्वाद के लिए।', 'Seven times over the whole form, for the complete blessing.'] }
    ]
  },

  team: {
    label: ['हमारी टीम', 'Our team'],
    title: ['काशी के घाटों पर सीखी विधि', 'A rite learned on the ghats of Kashi'],
    sample: true,
    lead: {
      name: ['पं. आदित्य मिश्र', 'Pt. Aditya Mishra'],
      role: ['मुख्य पंडित · काशी', 'Lead pandit · Kashi'],
      image: '/media/pandit.jpg',
      bio: ['पं. आदित्य मिश्र का बचपन दशाश्वमेध घाट की संध्या आरती के बीच बीता। आज वे हर आयोजन में आरती का नेतृत्व करते हैं, और उनकी टीम एक पोशाक, एक लय और एक स्वर में चलती है।', 'Pt. Aditya Mishra grew up among the evening aartis of Dashashwamedh Ghat. Today he leads the aarti at every event, with a team that moves in one costume, one rhythm and one voice.'],
      bio2: ['उनके लिए यह प्रदर्शन नहीं, साधना है। हर आयोजन से पहले वे परिवार से बात करते हैं, ताकि आरती उस परिवार की अपनी लगे।', 'For him this is not a performance but a practice. Before every event he speaks with the family, so the aarti feels like their own.'],
      facts: [
        { label: ['परंपरा', 'Tradition'], value: ['वैदिक आरती और पूजन', 'Vedic aarti and puja'] },
        { label: ['आधार', 'Based in'], value: ['वाराणसी', 'Varanasi'] },
        { label: ['भाषा', 'Languages'], value: ['संस्कृत · हिन्दी · अंग्रेज़ी', 'Sanskrit · Hindi · English'] }
      ]
    },
    groupImage: '/media/wedding.jpg',
    groupCaption: ['एक पोशाक, एक लय, एक स्वर', 'One costume, one rhythm, one voice'],
    members: [
      { name: ['पं. विवेक त्रिपाठी', 'Pt. Vivek Tripathi'], role: ['शंखनाद और मंत्रोच्चार', 'Conch and chanting'] },
      { name: ['पं. सौरभ पाण्डेय', 'Pt. Saurabh Pandey'], role: ['दीप आरती', 'Deep aarti'] },
      { name: ['पं. अंकित दुबे', 'Pt. Ankit Dubey'], role: ['धूप और कपूर आरती', 'Dhoop and kapoor aarti'] },
      { name: ['पं. हर्ष शुक्ल', 'Pt. Harsh Shukla'], role: ['मंच और सामग्री', 'Stage and materials'] }
    ],
    values: [
      { title: ['शुद्ध विधि', 'The full rite'], text: ['कोई छोटा रास्ता नहीं। हर आयोजन में आरती पूरे क्रम में।', 'No shortcuts. Every event receives the aarti in its full order.'] },
      { title: ['समय की पाबंदी', 'Always on time'], text: ['टीम कार्यक्रम से कम से कम एक घंटा पहले पहुँचती है।', 'The team arrives at least an hour before the programme.'] },
      { title: ['पूरी सामग्री', 'Everything we need'], text: ['दीप, धूप, कपूर, शंख, घंटी और पोशाक, सब हमारी ओर से।', 'Lamps, incense, camphor, conch, bells and costumes, all from us.'] }
    ]
  },

  teams: {
    label: ['टीम का आकार', 'Team sizes'],
    title: ['आपके आयोजन के अनुसार टीम', 'A team sized to your event'],
    sub: ['शुल्क आयोजन की तारीख, शहर और व्यवस्था पर निर्भर करता है। हम फ़ोन पर स्पष्ट बताते हैं।', 'Cost depends on the date, city and setup. We explain it clearly on a call.'],
    items: [
      { size: 3, name: ['सहज', 'Sahaj'], fit: ['घर, गृह प्रवेश, जन्मदिन', 'Homes, housewarmings, birthdays'], includes: [['3 पंडित, पारंपरिक पोशाक', '3 pandits in traditional dress'], ['पीतल के दीप, धूप, कपूर', 'Brass lamps, incense, camphor'], ['20 से 30 मिनट', '20 to 30 minutes']] },
      { size: 5, name: ['शुभ', 'Shubh'], fit: ['छोटे विवाह, कथा, सोसाइटी', 'Intimate weddings, kathas, societies'], includes: [['5 पंडित, एक पोशाक', '5 pandits in matching dress'], ['शंखनाद और घंटनाद', 'Conch and bells'], ['25 से 35 मिनट', '25 to 35 minutes']] },
      { size: 7, name: ['भव्य', 'Bhavya'], fit: ['विवाह, बड़े मंच, त्योहार', 'Weddings, large stages, festivals'], includes: [['7 पंडित, मंच पर पंक्तिबद्ध', '7 pandits in a stage line'], ['पुष्प वर्षा', 'Flower shower'], ['30 से 40 मिनट', '30 to 40 minutes']], featured: true },
      { size: 11, name: ['महा', 'Maha'], fit: ['पंडाल, मैदान, देव दीपावली', 'Pandals, grounds, Dev Deepawali'], includes: [['11 पंडित, पूर्ण महा आरती', '11 pandits, the full Maha Aarti'], ['पुष्प वर्षा और धूम्र', 'Flower shower and smoke'], ['35 से 45 मिनट', '35 to 45 minutes']] }
    ],
    host: ['आयोजक की ओर से: मंच या खुली जगह, बिजली, और खुली आग की अनुमति।', 'From the host: a stage or open space, power, and permission for an open flame.']
  },

  gallery: {
    label: ['झलकियाँ', 'Gallery'],
    title: ['हमारे आयोजनों से', 'From our ceremonies'],
    sub: ['असली आयोजन, असली परिवार। हर तस्वीर हमारी टीम की है।', 'Real events, real families. Every frame is our own team.'],
    items: [
      { src: '/media/wedding.mp4', poster: '/media/wedding.jpg', category: 'wedding', caption: ['विवाह मंच पर आरती', 'Aarti on a wedding stage'] },
      { src: '/media/pushpanjali.jpg', poster: '', category: 'festivals', caption: ['पुष्पांजलि', 'Pushpanjali'] },
      { src: '/media/wedding-finale.jpg', poster: '', category: 'wedding', caption: ['विवाह का समापन', 'The wedding finale'] },
      { src: '/media/street-line.jpg', poster: '', category: 'katha-jagran', caption: ['धूप आरती, सार्वजनिक उत्सव', 'Dhoop aarti at a public festival'] },
      { src: '/media/pandit.jpg', poster: '', category: 'festivals', caption: ['धूप आरती', 'Dhoop aarti'] },
      { src: '/media/petals.mp4', poster: '/media/pushpanjali.jpg', category: 'festivals', caption: ['पुष्प वर्षा', 'The flower shower'] },
      { src: '/media/wedding-sparks.jpg', poster: '', category: 'wedding', caption: ['वर-वधू का स्वागत', 'Welcoming the couple'] },
      { src: '/media/stage.jpg', poster: '', category: 'wedding', caption: ['दीप आरती, विवाह', 'Deep aarti at a wedding'] },
      { src: '/media/team-line.jpg', poster: '', category: 'festivals', caption: ['पूरी टीम, एक लय', 'The whole team, one rhythm'] },
      { src: '/media/street.mp4', poster: '/media/street.jpg', category: 'katha-jagran', caption: ['सार्वजनिक उत्सव', 'A public festival'] },
      { src: '/media/petal-throw.jpg', poster: '', category: 'festivals', caption: ['अंतिम अर्पण', 'The final offering'] },
      { src: '/media/couple.jpg', poster: '', category: 'wedding', caption: ['वर-वधू का आशीर्वाद', 'Blessing the couple'] }
    ]
  },

  cities: {
    label: ['जहाँ हम पहुँचे', 'Where we have been'],
    title: ['घाट से, देश भर के आँगन तक', 'From the ghat to courtyards across India'],
    sample: true,
    items: ['वाराणसी', 'लखनऊ', 'प्रयागराज', 'कानपुर', 'दिल्ली', 'नोएडा', 'गुरुग्राम', 'मुंबई', 'पुणे', 'इंदौर', 'भोपाल', 'जयपुर', 'पटना', 'रांची', 'कोलकाता', 'हैदराबाद', 'बेंगलुरु', 'अहमदाबाद'],
    itemsEn: ['Varanasi', 'Lucknow', 'Prayagraj', 'Kanpur', 'Delhi', 'Noida', 'Gurugram', 'Mumbai', 'Pune', 'Indore', 'Bhopal', 'Jaipur', 'Patna', 'Ranchi', 'Kolkata', 'Hyderabad', 'Bengaluru', 'Ahmedabad']
  },

  testimonials: {
    label: ['परिवारों के शब्द', 'In their words'],
    title: ['जिनके आँगन में आरती हुई', 'Families who hosted the aarti'],
    sample: true,
    items: [
      { quote: ['बेटी की वरमाला के समय जब सात पंडितों ने एक साथ दीप उठाए, पूरा पंडाल खड़ा हो गया। मेहमान आज भी उसी पल की बात करते हैं।', 'When seven pandits raised their lamps together at my daughter’s varmala, the whole hall stood up. Our guests still talk about that moment.'], name: ['सुनीता अग्रवाल', 'Sunita Agarwal'], meta: ['विवाह · लखनऊ', 'Wedding · Lucknow'] },
      { quote: ['नए घर की पहली शाम गंगा आरती से हुई। टीम समय से पहले आई, सब कुछ साथ लाई और बहुत शांति से विधि पूरी की।', 'Our new home’s first evening began with the Ganga Aarti. The team came early, brought everything, and performed the rite with great calm.'], name: ['राहुल और नेहा सिंह', 'Rahul & Neha Singh'], meta: ['गृह प्रवेश · नोएडा', 'Housewarming · Noida'] },
      { quote: ['माँ-पापा की 50वीं वर्षगांठ पर आरती के समय माँ की आँखें भर आईं। यह उपहार हम कभी नहीं भूलेंगे।', 'At my parents’ 50th anniversary, my mother had tears in her eyes during the aarti. We will never forget that gift.'], name: ['अमित वर्मा', 'Amit Verma'], meta: ['वर्षगांठ · इंदौर', 'Anniversary · Indore'] },
      { quote: ['भागवत कथा के समापन पर हज़ार से ज़्यादा लोग थे। ग्यारह पंडितों की महा आरती ने पूरे आयोजन को काशी बना दिया।', 'Over a thousand people attended the close of our Bhagwat Katha. The eleven-pandit Maha Aarti turned the whole ground into Kashi.'], name: ['श्री राम सेवा समिति', 'Shri Ram Seva Samiti'], meta: ['कथा · पटना', 'Katha · Patna'] }
    ]
  },

  faq: {
    label: ['सामान्य प्रश्न', 'Questions'],
    title: ['बुकिंग से पहले जो लोग पूछते हैं', 'What families ask before booking'],
    items: [
      { q: ['क्या आप हमारे शहर में आते हैं?', 'Do you travel to our city?'], a: ['हाँ। हमारी टीम देश के किसी भी शहर में आती है। यात्रा और ठहरने की व्यवस्था फ़ोन पर तय होती है।', 'Yes. Our team travels to any city in India. Travel and stay are agreed on the call.'] },
      { q: ['कितने दिन पहले बुक करना चाहिए?', 'How early should we book?'], a: ['विवाह सीज़न और त्योहारों के लिए 4 से 6 सप्ताह पहले। अन्य आयोजनों के लिए 1 से 2 सप्ताह पर्याप्त है।', 'Four to six weeks ahead for wedding season and festivals. One to two weeks is enough for other events.'] },
      { q: ['कितनी जगह चाहिए?', 'How much space is needed?'], a: ['5 पंडितों के लिए लगभग 20 x 8 फ़ुट का मंच या खुली जगह। बड़ी टीम के लिए हम माप पहले भेज देते हैं।', 'About a 20 x 8 ft stage or open area for five pandits. For larger teams we send measurements in advance.'] },
      { q: ['क्या बंद हॉल में आरती हो सकती है?', 'Can the aarti happen indoors?'], a: ['हाँ, यदि वेन्यू खुली आग की अनुमति देता है। हम धुएँ और दीपों का आकार हॉल के अनुसार रखते हैं।', 'Yes, if the venue allows an open flame. We scale the smoke and lamps to the hall.'] },
      { q: ['सामग्री कौन लाता है?', 'Who brings the materials?'], a: ['दीप, धूप, कपूर, शंख, घंटी, पुष्प और पोशाक, सब हमारी ओर से। आपको केवल मंच और बिजली की व्यवस्था करनी होती है।', 'Lamps, incense, camphor, conch, bells, flowers and costumes all come with us. You only arrange the stage and power.'] },
      { q: ['बुकिंग कैसे पक्की होती है?', 'How is a booking confirmed?'], a: ['तारीख तय होने पर अग्रिम राशि से बुकिंग पक्की होती है। पूरी जानकारी नियम और शर्तें पृष्ठ पर है।', 'A booking is confirmed with an advance once the date is agreed. Details are on the terms page.'] }
    ]
  },

  cta: {
    label: ['बातचीत से शुरुआत', 'Begin with a conversation'],
    title: ['आपका आयोजन, काशी की आरती', 'Your celebration, Kashi’s aarti'],
    sub: ['तारीख और शहर बताइए। बाकी सब हम फ़ोन पर समझ लेंगे।', 'Tell us the date and city. We will work out everything else on a call.']
  },

  enquiry: {
    label: ['संपर्क', 'Contact'],
    title: ['बातचीत से शुरुआत', 'Begin with a conversation'],
    sub: ['तीन छोटे चरण। फिर हम आपको फ़ोन करेंगे।', 'Three short steps. Then we will call you.'],
    teams: [3, 5, 7, 11],
    steps: [['अवसर', 'Occasion'], ['विवरण', 'Details'], ['आप', 'You']],
    next: ['आगे', 'Continue'],
    back: ['पीछे', 'Back'],
    send: ['पूछताछ भेजें', 'Send enquiry'],
    sending: ['भेज रहे हैं…', 'Sending…'],
    done: ['धन्यवाद, आपकी पूछताछ मिल गई', 'Thank you, we have your enquiry'],
    doneSub: ['हम जल्द ही फ़ोन करेंगे। चाहें तो अभी व्हाट्सऐप पर बात शुरू करें।', 'We will call you shortly. You can also start on WhatsApp right now.'],
    reference: ['पूछताछ क्रमांक', 'Enquiry number'],
    again: ['एक और पूछताछ', 'Send another'],
    fail: ['अभी भेज नहीं पाए। कृपया सीधे कॉल या व्हाट्सऐप करें।', 'Could not send right now. Please call or WhatsApp us directly.'],
    fields: {
      team: ['पंडित टीम', 'Pandit team'],
      teamUnsure: ['अभी तय नहीं', 'Not sure yet'],
      pandits: ['पंडित', 'pandits'],
      date: ['आयोजन की तारीख', 'Event date'],
      city: ['शहर', 'City'],
      venue: ['स्थान का प्रकार', 'Venue type'],
      venues: [['घर / आँगन', 'Home / courtyard'], ['बैंक्वेट / होटल', 'Banquet / hotel'], ['खुला मैदान / पंडाल', 'Open ground / pandal'], ['मंदिर', 'Temple']],
      name: ['आपका नाम', 'Your name'],
      phone: ['मोबाइल नंबर', 'Mobile number'],
      message: ['कुछ और बताना चाहें', 'Anything else'],
      optional: ['वैकल्पिक', 'optional']
    },
    channels: {
      call: ['सीधे बात करें', 'Speak to us'],
      whatsapp: ['व्हाट्सऐप', 'WhatsApp'],
      whatsappNote: ['आमतौर पर एक घंटे में उत्तर', 'Usually replies within an hour'],
      email: ['ईमेल', 'Email'],
      visit: ['आधार', 'Based in'],
      hours: ['समय', 'Hours']
    }
  },

  footer: {
    blessing: ['॥ सर्वे भवन्तु सुखिनः ॥', '॥ Sarve bhavantu sukhinah ॥'],
    line: ['काशी से, श्रद्धा के साथ', 'From Kashi, with devotion'],
    policies: ['नीतियाँ', 'Policies'],
    pages: ['पृष्ठ', 'Pages'],
    reach: ['संपर्क', 'Reach us']
  },

  policies: [
    {
      slug: 'terms',
      title: ['नियम और शर्तें', 'Terms & Conditions'],
      sample: true,
      body: [
        'बुकिंग\nतारीख तय होने पर कुल राशि का 30% अग्रिम देकर बुकिंग पक्की होती है। शेष राशि आयोजन के दिन, आरती से पहले देय है।\n\nआयोजक की ज़िम्मेदारी\nमंच या खुली जगह, बिजली, और वेन्यू से खुली आग की अनुमति आयोजक की ओर से होगी।\n\nयात्रा\nवाराणसी से बाहर के आयोजनों में टीम की यात्रा और ठहरने का खर्च आयोजक वहन करते हैं, जैसा फ़ोन पर तय हो।\n\nसमय\nटीम कार्यक्रम से एक घंटा पहले पहुँचती है। आयोजक की ओर से देरी होने पर टीम दो घंटे तक प्रतीक्षा करती है।',
        'Booking\nA booking is confirmed with a 30% advance once the date is agreed. The balance is due on the event day, before the aarti.\n\nHost responsibilities\nThe host provides a stage or open area, power, and the venue’s permission for an open flame.\n\nTravel\nFor events outside Varanasi, the host covers the team’s travel and stay, as agreed on the call.\n\nTiming\nThe team arrives an hour before the programme. If the host is delayed, the team waits for up to two hours.'
      ]
    },
    {
      slug: 'refund',
      title: ['रद्दीकरण और वापसी', 'Cancellation & Refunds'],
      sample: true,
      body: [
        'आयोजन से 30 दिन पहले रद्द करने पर अग्रिम राशि का 75% लौटाया जाता है।\n15 से 29 दिन पहले रद्द करने पर 50% लौटाया जाता है।\n15 दिन से कम समय पर अग्रिम राशि वापस नहीं होती।\n\nतारीख बदलना\nउपलब्धता होने पर एक बार तारीख बिना शुल्क बदली जा सकती है।\n\nहमारी ओर से रद्द\nयदि किसी कारण टीम नहीं पहुँच पाती, तो पूरी राशि लौटाई जाती है।',
        'Cancelling 30 or more days before the event returns 75% of the advance.\nCancelling 15 to 29 days before returns 50%.\nWithin 15 days, the advance is not refunded.\n\nChanging the date\nThe date can be changed once at no cost, subject to availability.\n\nIf we cancel\nIf our team cannot attend for any reason, the full amount is refunded.'
      ]
    },
    {
      slug: 'privacy',
      title: ['गोपनीयता नीति', 'Privacy Policy'],
      sample: true,
      body: [
        'हम क्या लेते हैं\nपूछताछ फ़ॉर्म में आपका नाम, मोबाइल नंबर, शहर, तारीख और आयोजन का विवरण।\n\nक्यों\nकेवल आपसे संपर्क करने और आयोजन की योजना बनाने के लिए।\n\nकौन देखता है\nकेवल काशी ज्योत इवेंट्स की टीम। हम आपकी जानकारी किसी को बेचते या साझा नहीं करते।\n\nहटाना\nअपनी जानकारी हटवाने के लिए हमें ईमेल या व्हाट्सऐप करें।',
        'What we collect\nYour name, mobile number, city, date and event details from the enquiry form.\n\nWhy\nOnly to contact you and plan your event.\n\nWho sees it\nOnly the Kashi Jyot Events team. We never sell or share your details.\n\nRemoval\nEmail or WhatsApp us to have your details deleted.'
      ]
    }
  ]
};

export const isPlainObject = v => v && typeof v === 'object' && !Array.isArray(v);

export function deepMerge(base, over) {
  if (over === undefined || over === null) return base;
  if (!isPlainObject(base) || !isPlainObject(over)) return over;
  const out = { ...base };
  for (const key of Object.keys(over)) out[key] = deepMerge(base[key], over[key]);
  return out;
}
