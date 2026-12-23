export function formatPriceIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function buildWhatsAppUrl(item, phone = '6281234567890') {
  const message = [
    'Halo, saya tertarik dengan item ini:',
    `Judul: ${item.title}`,
    `ID: ${item.id}`,
    `Ukuran: ${item.size}`,
    `Harga: ${formatPriceIDR(item.price)}`,
  ].join('\n')

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
