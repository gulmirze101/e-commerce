
function renderOrders() {
  const ordersGrid = document.getElementById('orders-grid');
  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  if (!orders || orders.length === 0) {
    ordersGrid.innerHTML = '<p style="padding:20px;">You have no orders yet.</p>';
    return;
  }

  let html = '';
  orders.forEach(order => {
    const placed = formatDate(order.placedAt);
    const orderHeader = `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${placed}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${order.total.toFixed(2)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">
    `;

    let itemsHtml = '';
    order.items.forEach(item => {
      itemsHtml += `
        <div class="product-image-container">
          <img src="${item.image}">
        </div>

        <div class="product-details">
          <div class="product-name">${item.name}</div>
          <div class="product-delivery-date">Arriving on: TBD</div>
          <div class="product-quantity">Quantity: ${item.quantity}</div>
          <button class="buy-again-button button-primary" data-product-id="${item.id}">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?productId=${item.id}">
            <button class="track-package-button button-secondary">Track package</button>
          </a>
        </div>
      `;
    });

    html += orderHeader + itemsHtml + '\n        </div>\n      </div>';
  });

  ordersGrid.innerHTML = html;

  
  document.querySelectorAll('.buy-again-button').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      buyAgain(productId);
    });
  });
}

function buyAgain(productId) {
  const products = window.products || [];
  const product = products.find(p => p.id === productId);
  if (!product) {
    alert('Product not found');
    return;
  }

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, image: product.image, priceCents: product.priceCents, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart');
}

function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}


document.addEventListener('DOMContentLoaded', renderOrders);
