const text = (key, label, options = {}) => ({ key, label, type: 'bilingual', ...options });
const long = (key, label) => text(key, label, { multiline: true });
const media = (key, label, accept = 'image') => ({ key, label, type: 'media', accept });
const plain = (key, label, options = {}) => ({ key, label, type: 'plain', ...options });

export const SECTIONS = [
  {
    id: 'hero',
    label: 'Opening scene',
    path: ['hero'],
    fields: [text('eyebrow', 'Small line above title'), text('title', 'Title, line 1'), text('title2', 'Title, line 2'), long('sub', 'Description'), media('video', 'Background video', 'video'), media('poster', 'Poster image shown while video loads')]
  },
  {
    id: 'promise',
    label: 'Arch message',
    path: ['promise'],
    fields: [text('left', 'Left of the arch'), text('right', 'Right of the arch')]
  },
  {
    id: 'chant',
    label: 'Chant band',
    path: [],
    fields: [{ key: 'chant', label: 'Words in the moving band', type: 'list', itemLabel: 'Word', blank: () => ['', ''], item: [{ key: null, label: 'Word', type: 'bilingual' }] }]
  },
  {
    id: 'ritual',
    label: 'Aarti ritual',
    path: ['ritual'],
    fields: [
      text('eyebrow', 'Small heading'),
      text('title', 'Title'),
      { key: 'steps', label: 'Steps (each lights one tier of the lamp)', type: 'list', itemLabel: 'Step', max: 4, blank: () => ({ name: ['', ''], line: ['', ''] }), item: [text('name', 'Name'), long('line', 'Description')] }
    ]
  },
  {
    id: 'occasions',
    label: 'Occasions',
    path: ['occasions'],
    fields: [
      text('eyebrow', 'Small heading'),
      text('title', 'Title'),
      text('ask', 'Button text'),
      {
        key: 'items',
        label: 'Occasions',
        type: 'list',
        itemLabel: 'Occasion',
        blank: () => ({ id: `occasion-${Date.now().toString(36)}`, name: ['', ''], line: ['', ''], image: '', video: '' }),
        item: [plain('id', 'Short id (used in enquiries)'), text('name', 'Name'), long('line', 'Description'), media('image', 'Photo'), media('video', 'Video that plays on hover (optional)', 'video')]
      }
    ]
  },
  {
    id: 'lead',
    label: 'Lead pandit',
    path: ['lead'],
    fields: [text('eyebrow', 'Small heading'), text('title', 'Title'), long('a', 'Paragraph 1'), long('b', 'Paragraph 2'), long('quote', 'Large quote'), media('image', 'Portrait')]
  },
  {
    id: 'moments',
    label: 'Gallery',
    path: ['moments'],
    fields: [
      text('eyebrow', 'Small heading'),
      text('title', 'Title'),
      {
        key: 'items',
        label: 'Photos and videos',
        type: 'list',
        itemLabel: 'Moment',
        blank: () => ({ type: 'image', src: '', poster: '', caption: ['', ''] }),
        item: [media('src', 'Photo or video', 'any'), media('poster', 'Video poster (optional)'), text('caption', 'Caption')]
      }
    ]
  },
  {
    id: 'enquiry',
    label: 'Enquiry form',
    path: ['enquiry'],
    fields: [text('eyebrow', 'Small heading'), text('title', 'Title'), long('sub', 'Description'), media('background', 'Background video', 'video'), { key: 'teams', label: 'Team sizes (pandits)', type: 'numbers' }, text('done', 'Thank-you title'), long('doneSub', 'Thank-you message')]
  },
  {
    id: 'contact',
    label: 'Contact & brand',
    path: [],
    fields: [
      text('brand', 'Short brand name'),
      text('brandFull', 'Full brand name'),
      { key: 'contact', type: 'group', fields: [plain('phone', 'Phone number'), plain('whatsapp', 'WhatsApp number (if different)'), plain('email', 'Email'), plain('instagram', 'Instagram link'), plain('youtube', 'YouTube link'), text('city', 'City')] },
      { key: 'footer', type: 'group', fields: [text('blessing', 'Footer blessing'), text('line', 'Footer line')] }
    ]
  }
];
