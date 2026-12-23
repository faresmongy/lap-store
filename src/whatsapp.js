// The order message that the storefront sends to WhatsApp.
// The number is the demo number used across the site; change it in one place.

export const WHATSAPP_NUMBER = '201234567890';

export const buildOrderMessage = (items, total) => {
  const lines = items.map(
    (item) => `- ${item.name} × ${item.quantity} = ${item.price * item.quantity} جنيه`
  );
  return ['طلب جديد من LAP STORE:', ...lines, `الإجمالي: ${total} جنيه`].join('\n');
};

export const buildWhatsAppUrl = (items, total) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage(items, total))}`;
