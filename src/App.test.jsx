import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the storefront with the catalogue', () => {
    render(<App />);
    expect(screen.getAllByText(/LAP STORE/).length).toBeGreaterThan(0);
    expect(screen.getByText('Dell Latitude 5480')).toBeTruthy();
  });
});
