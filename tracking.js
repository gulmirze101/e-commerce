
function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('productId');
}


function loadTrackingInfo() {
  const productId = getProductIdFromURL();
  
  if (!productId) {
    document.getElementById('product-name').textContent = 'No product selected';
    return;
  }


  const product = products.find(p => p.id === productId);
  
  if (!product) {
    document.getElementById('product-name').textContent = 'Product not found';
    return;
  }

 
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-quantity').textContent = 'Quantity: 1';
  document.getElementById('product-image').src = product.image;
  document.getElementById('delivery-date').textContent = 'Arriving on Monday, June 13';
  document.getElementById('current-status').textContent = 'Shipped';
}


document.addEventListener('DOMContentLoaded', loadTrackingInfo);
