
let cart = JSON.parse(localStorage.getItem('cart')) || [];


function renderCheckout() {
  const orderSummary = document.getElementById('order-summary');
  
  if (cart.length === 0) {
    orderSummary.innerHTML = '<p style="padding: 20px;">Your cart is empty</p>';
    updatePaymentSummary();
    return;
  }
  
  let cartHTML = '';
  
  cart.forEach((item) => {
    const itemTotal = (item.priceCents * item.quantity) / 100;
    const itemPrice = (item.priceCents / 100).toFixed(2);
    
    cartHTML += `
      <div class="cart-item-container">
        <div class="delivery-date">
          Delivery date: Tuesday, June 21
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${item.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${item.name}
            </div>
            <div class="product-price">
              $${itemPrice}
            </div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label">${item.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary" onclick="updateQuantity('${item.id}')">
                Update
              </span>
              <span class="delete-quantity-link link-primary" onclick="deleteItem('${item.id}')">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            <div class="delivery-option">
              <input type="radio" checked
                class="delivery-option-input"
                name="delivery-option-${item.id}">
              <div>
                <div class="delivery-option-date">
                  Tuesday, June 21
                </div>
                <div class="delivery-option-price">
                  FREE Shipping
                </div>
              </div>
            </div>
            <div class="delivery-option">
              <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${item.id}">
              <div>
                <div class="delivery-option-date">
                  Wednesday, June 15
                </div>
                <div class="delivery-option-price">
                  $4.99 - Shipping
                </div>
              </div>
            </div>
            <div class="delivery-option">
              <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${item.id}">
              <div>
                <div class="delivery-option-date">
                  Monday, June 13
                </div>
                <div class="delivery-option-price">
                  $9.99 - Shipping
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  
  orderSummary.innerHTML = cartHTML;
  updatePaymentSummary();
}


function deleteItem(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCheckout();
}


function updateQuantity(productId) {
  const newQuantity = prompt('Enter new quantity:');
  if (newQuantity && newQuantity > 0) {
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = parseInt(newQuantity);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCheckout();
    }
  }
}


function updatePaymentSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.priceCents * item.quantity / 100), 0);
  const shipping = totalItems > 0 ? 4.99 : 0;
  const total = subtotal + shipping;
  
  
  const cartItemCountElement = document.querySelector('.cart-item-count');
  if (cartItemCountElement) {
    cartItemCountElement.textContent = totalItems;
  }
  
  
  const summaryItemCount = document.getElementById('summary-item-count');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryShipping = document.getElementById('summary-shipping');
  const summaryBeforeTax = document.getElementById('summary-before-tax');
  const summaryTotal = document.getElementById('summary-total');
  
  if (summaryItemCount) summaryItemCount.textContent = totalItems;
  if (summarySubtotal) summarySubtotal.textContent = '$' + subtotal.toFixed(2);
  if (summaryShipping) summaryShipping.textContent = '$' + shipping.toFixed(2);
  if (summaryBeforeTax) summaryBeforeTax.textContent = '$' + total.toFixed(2);
  if (summaryTotal) summaryTotal.textContent = '$' + total.toFixed(2);
}

renderCheckout();


function placeOrder() {
  if (!cart || cart.length === 0) return;

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  const subtotal = cart.reduce((sum, item) => sum + (item.priceCents * item.quantity / 100), 0);
  const shipping = cart.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  const order = {
    id: generateId(),
    placedAt: new Date().toISOString(),
    items: cart,
    subtotal: parseFloat(subtotal.toFixed(2)),
    shipping: parseFloat(shipping.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };

  orders.unshift(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));

  
  updatePaymentSummary();
  window.location.href = 'orders.html';
}


function generateId() {
  return 'order-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
}


document.addEventListener('DOMContentLoaded', function() {
  const placeOrderBtn = document.querySelector('.place-order-button');
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', function() {
      placeOrder();
    });
  }
});
