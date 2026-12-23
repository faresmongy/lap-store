// Cart logic, kept out of the components so it can be tested on its own.
// A cart item is a product from products.js plus a quantity.

export const addItem = (items, product) => {
  const existing = items.find((item) => item.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...items, { ...product, quantity: 1 }];
};

export const removeItem = (items, id) => items.filter((item) => item.id !== id);

export const changeQuantity = (items, id, quantity) => {
  if (quantity < 1) {
    return removeItem(items, id);
  }
  return items.map((item) => (item.id === id ? { ...item, quantity } : item));
};

export const cartTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const cartCount = (items) =>
  items.reduce((count, item) => count + item.quantity, 0);
