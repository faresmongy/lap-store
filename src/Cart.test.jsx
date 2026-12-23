import { describe, expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Cart from './components/Cart';

const dell = { id: 1, name: 'Dell Latitude 5480', price: 7500, image: 'dell.jpg' };

const renderCart = (cartItems, handlers = {}) =>
  render(
    <MemoryRouter>
      <Cart
        cartItems={cartItems}
        onRemove={handlers.onRemove || (() => {})}
        onQuantityChange={handlers.onQuantityChange || (() => {})}
      />
    </MemoryRouter>
  );

describe('Cart', () => {
  test('shows the empty state when there is nothing in it', () => {
    renderCart([]);
    expect(screen.getByText('السلة فارغة')).toBeTruthy();
  });

  test('shows the total for the items and their quantities', () => {
    renderCart([{ ...dell, quantity: 2 }]);
    expect(screen.getByText(/الإجمالي/).textContent).toContain('15000');
  });

  test('asks to remove the line when حذف is clicked', () => {
    const onRemove = vi.fn();
    renderCart([{ ...dell, quantity: 1 }], { onRemove });
    fireEvent.click(screen.getByText('حذف'));
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  test('asks for the next quantity when + is clicked', () => {
    const onQuantityChange = vi.fn();
    renderCart([{ ...dell, quantity: 1 }], { onQuantityChange });
    fireEvent.click(screen.getByLabelText('زيادة الكمية'));
    expect(onQuantityChange).toHaveBeenCalledWith(1, 2);
  });
});
