function addToCart(nama, harga) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  // Pastikan harga selalu angka
  harga = parseInt(harga);

  const idx = cart.findIndex(item => item.nama === nama);
  if (idx > -1) {
    cart[idx].jumlah += 1;
  } else {
    cart.push({ nama, harga, jumlah: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert('Produk ditambahkan ke keranjang!');
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  document.getElementById('cart-count').textContent = cart.reduce((a, b) => a + b.jumlah, 0);
}

document.addEventListener('DOMContentLoaded', updateCartCount);
