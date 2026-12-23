import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the storefront with the catalogue', () => {
    render(<App />);
    expect(screen.getAllByText(/LAP STORE/).length).toBeGreaterThan(0);
    expect(screen.getByText('Dell Latitude 5480')).toBeTruthy();
  });

  test('carries the cart from the catalogue to the checkout page', () => {
    render(<App />);

    fireEvent.click(screen.getAllByText('أضف إلى السلة')[0]);
    fireEvent.click(screen.getByText('السلة'));
    expect(screen.getByText(/الإجمالي: 7500/)).toBeTruthy();

    fireEvent.click(screen.getByText('إتمام الشراء'));

    expect(screen.getByText('إتمام الطلب')).toBeTruthy();
    expect(screen.getByText('Dell Latitude 5480')).toBeTruthy();
    expect(screen.getByText(/الإجمالي: 7500/)).toBeTruthy();
    expect(screen.getByText('أرسل الطلب على واتساب')).toBeTruthy();
  });
});
