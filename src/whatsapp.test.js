import { describe, expect, test } from 'vitest';
import { buildOrderMessage, buildWhatsAppUrl } from './whatsapp';

const items = [
  { id: 1, name: 'Dell Latitude 5480', price: 7500, quantity: 2 },
  { id: 2, name: 'HP ProBook 440 G5', price: 9000, quantity: 1 },
];

describe('buildOrderMessage', () => {
  test('lists every line with its quantity and line total, then the total', () => {
    expect(buildOrderMessage(items, 24000)).toBe(
      [
        'طلب جديد من LAP STORE:',
        '- Dell Latitude 5480 × 2 = 15000 جنيه',
        '- HP ProBook 440 G5 × 1 = 9000 جنيه',
        'الإجمالي: 24000 جنيه',
      ].join('\n')
    );
  });

  test('says the total even for one line', () => {
    const message = buildOrderMessage([items[1]], 9000);
    expect(message).toContain('- HP ProBook 440 G5 × 1 = 9000 جنيه');
    expect(message).toContain('الإجمالي: 9000 جنيه');
  });
});

describe('buildWhatsAppUrl', () => {
  test('opens the store WhatsApp number with the order as the text', () => {
    const url = buildWhatsAppUrl(items, 24000);
    expect(url.startsWith('https://wa.me/201234567890?text=')).toBe(true);
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(buildOrderMessage(items, 24000));
  });
});
