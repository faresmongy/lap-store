import { describe, expect, test } from 'vitest';
import { addItem, removeItem, changeQuantity, cartTotal, cartCount } from './cart';

const dell = { id: 1, name: 'Dell Latitude 5480', price: 7500 };
const hp = { id: 2, name: 'HP ProBook 440 G5', price: 9000 };

describe('addItem', () => {
  test('adds a product with quantity 1', () => {
    const cart = addItem([], dell);
    expect(cart).toHaveLength(1);
    expect(cart[0].id).toBe(1);
    expect(cart[0].quantity).toBe(1);
  });

  test('adding the same product again raises its quantity instead of adding a line', () => {
    const cart = addItem(addItem([], dell), dell);
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(2);
  });

  test('keeps separate lines for different products', () => {
    const cart = addItem(addItem([], dell), hp);
    expect(cart).toHaveLength(2);
    expect(cart.map((item) => item.id)).toEqual([1, 2]);
  });

  test('does not change the cart it is given', () => {
    const cart = [];
    addItem(cart, dell);
    expect(cart).toHaveLength(0);
  });
});

describe('removeItem', () => {
  test('removes the product with that id', () => {
    const cart = addItem(addItem([], dell), hp);
    const after = removeItem(cart, 1);
    expect(after).toHaveLength(1);
    expect(after[0].id).toBe(2);
  });

  test('leaves the cart alone when the id is not in it', () => {
    const cart = addItem([], dell);
    expect(removeItem(cart, 99)).toEqual(cart);
  });
});

describe('changeQuantity', () => {
  test('sets the quantity of one line', () => {
    const cart = changeQuantity(addItem([], dell), 1, 3);
    expect(cart[0].quantity).toBe(3);
  });

  test('drops the line when the quantity goes below 1', () => {
    const cart = changeQuantity(addItem([], dell), 1, 0);
    expect(cart).toHaveLength(0);
  });

  test('only touches the line with that id', () => {
    const cart = changeQuantity(addItem(addItem([], dell), hp), 2, 4);
    expect(cart[0].quantity).toBe(1);
    expect(cart[1].quantity).toBe(4);
  });
});

describe('cartTotal', () => {
  test('is 0 for an empty cart', () => {
    expect(cartTotal([])).toBe(0);
  });

  test('adds up the prices', () => {
    expect(cartTotal(addItem(addItem([], dell), hp))).toBe(16500);
  });

  test('counts the quantity of each line', () => {
    const cart = changeQuantity(addItem([], dell), 1, 3);
    expect(cartTotal(cart)).toBe(22500);
  });
});

describe('cartCount', () => {
  test('counts every unit in the cart', () => {
    const cart = changeQuantity(addItem(addItem([], dell), hp), 1, 2);
    expect(cartCount(cart)).toBe(3);
  });
});
