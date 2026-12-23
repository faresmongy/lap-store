import { describe, expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Cart from './components/Cart';

const dell = { id: 1, name: 'Dell Latitude 5480', price: 7500, image: 'dell.jpg' };

describe('Cart', () => {
  test('shows the empty state when there is nothing in it', () => {
    render(<Cart cartItems={[]} onRemove={() => {}} onQuantityChange={() => {}} />);
    expect(screen.getByText('السلة فارغة')).toBeTruthy();
  });

  test('shows the total for the items and their quantities', () => {
    const items = [{ ...dell, quantity: 2 }];
    render(<Cart cartItems={items} onRemove={() => {}} onQuantityChange={() => {}} />);
    expect(screen.getByText(/الإجمالي/).textContent).toContain('15000');
  });

  test('asks to remove the line when حذف is clicked', () => {
    const onRemove = vi.fn();
    render(<Cart cartItems={[{ ...dell, quantity: 1 }]} onRemove={onRemove} onQuantityChange={() => {}} />);
    fireEvent.click(screen.getByText('حذف'));
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  test('asks for the next quantity when + is clicked', () => {
    const onQuantityChange = vi.fn();
    render(
      <Cart
        cartItems={[{ ...dell, quantity: 1 }]}
        onRemove={() => {}}
        onQuantityChange={onQuantityChange}
      />
    );
    fireEvent.click(screen.getByLabelText('زيادة الكمية'));
    expect(onQuantityChange).toHaveBeenCalledWith(1, 2);
  });
});
