export function whatsappLink(contact, text = '') {
  const digits = (contact.whatsapp || contact.phone || '').replace(/\D/g, '');
  const number = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export const telLink = phone => `tel:${(phone || '').replace(/[^\d+]/g, '')}`;
