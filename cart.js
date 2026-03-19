// TechStore – Cart Management

function getCart() {
  const c = localStorage.getItem('ts_cart');
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem('ts_cart', JSON.stringify(cart));
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const cart = getCart();
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, emoji: p.emoji, qty: 1 });
  saveCart(cart);
  updateCartUI();
  showToast(p.name + ' added to cart');
}

function changeQty(id, delta) {
  const cart = getCart();
  const i = cart.findIndex(x => x.id === id);
  if (i === -1) return;
  cart[i].qty += delta;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  saveCart(cart);
  updateCartUI();
}

function updateCartUI() {
  const cart = getCart();
  const total = cart.reduce((a, c) => a + c.qty, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.textContent = total;

  const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const subEl = document.getElementById('subtotal');
  const grandEl = document.getElementById('grandTotal');
  if (subEl) subEl.textContent = '₹' + sub.toLocaleString();
  if (grandEl) grandEl.textContent = '₹' + (sub + 99).toLocaleString();

  const itemsEl = document.getElementById('cartItems');
  if (!itemsEl) return;
  if (!cart.length) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    return;
  }
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
      </div>
    </div>`).join('');
}

function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
}

function checkout() {
  const user = getUser();
  if (!user) { openAuth(); toggleCart(); return; }
  const cart = getCart();
  if (!cart.length) { showToast('Your cart is empty'); return; }
  const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const oid = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
  addOrder({
    id: oid,
    items: cart.map(c => ({ name: c.name, qty: c.qty, price: c.price })),
    total: sub + 99,
    status: 'Processing',
    date: new Date().toISOString().split('T')[0],
    address: '42 MG Road, Chennai'
  });
  saveCart([]);
  updateCartUI();
  toggleCart();
  showToast('Order ' + oid + ' placed successfully!');
}
