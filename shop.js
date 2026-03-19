// TechStore – Shop / Product Listing

let activeFilter = 'All';

function setFilter(f) {
  activeFilter = f;
  renderProducts();
}

function renderProducts() {
  const search = (document.getElementById('searchBox')?.value || '').toLowerCase();

  // Render filter chips
  const fr = document.getElementById('filterRow');
  if (fr) {
    fr.innerHTML = CATEGORIES.map(c => `
      <div class="filter-chip${activeFilter === c ? ' active' : ''}" onclick="setFilter('${c}')">${c}</div>
    `).join('');
  }

  // Filter products
  let prods = PRODUCTS;
  if (activeFilter !== 'All') prods = prods.filter(p => p.cat === activeFilter);
  if (search) prods = prods.filter(p =>
    p.name.toLowerCase().includes(search) || p.cat.toLowerCase().includes(search)
  );

  const grid = document.getElementById('productGrid');
  if (!grid) return;

  if (!prods.length) {
    grid.innerHTML = '<p class="muted-text" style="padding:20px 0">No products found.</p>';
    return;
  }

  grid.innerHTML = prods.map(p => `
    <div class="card" onclick="window.location.href='pages/product.html?id=${p.id}'">
      <div class="card-img">${p.emoji}</div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-sub">${p.cat} · ${p.rating}★ (${p.reviews})</div>
        <div class="card-price">₹${p.price.toLocaleString()}</div>
        <div class="card-footer">
          <span class="tag ${p.stock <= 10 ? 'tag-warn' : ''}">
            ${p.stock <= 10 ? 'Only ' + p.stock + ' left' : 'In Stock'}
          </span>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>`).join('');
}
