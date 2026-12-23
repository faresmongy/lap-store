import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Checkout from './pages/Checkout';
import { buildOrderMessage } from './whatsapp';

const items = [
  { id: 1, name: 'Dell Latitude 5480', price: 7500, quantity: 2, image: 'dell.jpg' },
  { id: 2, name: 'HP ProBook 440 G5', price: 9000, quantity: 1, image: 'hp.jpg' },
];

describe('Checkout', () => {
  test('shows the empty state when the cart is empty', () => {
    render(<Checkout cartItems={[]} />);
    expect(screen.getByText('السلة فارغة')).toBeTruthy();
  });

  test('shows each line with its quantity and line total', () => {
    render(<Checkout cartItems={items} />);
    expect(screen.getByText('2 × 7500 = 15000 جنيه')).toBeTruthy();
    expect(screen.getByText('1 × 9000 = 9000 جنيه')).toBeTruthy();
    expect(screen.getByText(/الإجمالي: 24000/)).toBeTruthy();
  });

  test('offers a WhatsApp link that carries the whole order', () => {
    render(<Checkout cartItems={items} />);
    const link = screen.getByText('أرسل الطلب على واتساب');
    const href = link.getAttribute('href');
    expect(href.startsWith('https://wa.me/201234567890?text=')).toBe(true);
    expect(decodeURIComponent(href.split('?text=')[1])).toBe(buildOrderMessage(items, 24000));
  });
});
