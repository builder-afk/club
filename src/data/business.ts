import { StoreInfo } from '@/types';

export const STORE_DATA: StoreInfo = {
  name: 'Clubhouse',
  legalName: 'Clubhouse Retail',
  hindiName: 'क्लबहाउस',
  tagline: 'FIND YOUR NEXT LOOK.',
  supportingStatement:
    'Discover contemporary styles, timeless essentials and new collections at Clubhouse.',
  address: {
    line1: '',
    area: '',
    subDistrict: '',
    city: '',
    state: '',
    pincode: '',
    formatted: '',
    landmark: '',
  },
  phone: '+917376284881',
  displayPhone: '+91 73762 84881',
  whatsappNumber: '917376284881',
  openingHours: {
    days: 'Monday – Sunday (All 7 Days)',
    openTime: '10:30 AM onwards',
    formatted: 'Open Daily from 10:30 AM',
    timingNotice: 'Store opens at 10:30 AM. Peak evening shopping hours are between 5:00 PM – 8:30 PM.',
  },
};

export function getWhatsAppProductUrl(productName: string, category?: string, size?: string, color?: string): string {
  const baseNumber = STORE_DATA.whatsappNumber;
  let text = `Hi Clubhouse, I'm exploring your digital collection and interested in:\n\n*${productName}*${category ? ` (${category})` : ''}`;
  
  if (size || color) {
    text += `\nSelected options: ${size ? `Size: ${size}` : ''}${size && color ? ' | ' : ''}${color ? `Color: ${color}` : ''}`;
  }
  
  text += '\n\nCould you please share:';
  text += '\n• In-store price & current availability';
  text += '\n• Available sizes & colors';
  text += '\n• Store address / fitting assistance';
  text += '\n\nThank you!';

  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppLookbookUrl(lookTitle: string, lookSubtitle?: string): string {
  const baseNumber = STORE_DATA.whatsappNumber;
  let text = `Hi Clubhouse, I was browsing the *Clubhouse Lookbook* on your website and loved this look:\n\n✨ *${lookTitle}*`;
  if (lookSubtitle) text += `\n_${lookSubtitle}_`;
  text += '\n\nCould you please share available sizes, similar options, and price range for this style? I am planning to visit your store soon.';
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(text)}`;
}

interface OrderLine {
  name: string;
  size?: string;
  color?: string;
  quantity: number;
  lineTotal: number;
}

export function getWhatsAppOrderUrl(lines: OrderLine[], total: number): string {
  const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
  const items = lines.map((line, index) => {
    const options = [
      line.size && `Size: ${line.size}`,
      line.color && `Color: ${line.color}`,
      `Qty: ${line.quantity}`,
    ].filter(Boolean);
    return `${index + 1}. *${line.name}*\n${options.join(' | ')}\n${rupees(line.lineTotal)}`;
  });
  const text = `Hi Clubhouse, I'd like to order these from your website:\n\n${items.join('\n\n')}\n\n*Total: ${rupees(total)}*\n\nPlease confirm availability and how I can collect and pay. Thank you!`;
  return `https://wa.me/${STORE_DATA.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppGeneralUrl(inquirySubject: string = 'General Inquiry'): string {
  const baseNumber = STORE_DATA.whatsappNumber;
  const text = `Hi Clubhouse, I'm visiting your website and have an inquiry regarding: *${inquirySubject}*.\n\nCould you please assist me with collection details and store timings?`;
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(text)}`;
}

export function getCallStoreUrl(): string {
  return `tel:${STORE_DATA.phone}`;
}

