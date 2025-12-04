let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderProducts(productsToRender = products) {
  const productsGrid = document.getElementById('products-grid');
  productsGrid.innerHTML = ''; 
  
  if (productsToRender.length === 0) {
    productsGrid.innerHTML = '<p style="padding: 20px; grid-column: 1/-1;">No products found</p>';
    return;
  }
  
  productsToRender.forEach((product, index) => {
    const productHTML = `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image" src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="images/ratings/rating-${(product.rating.stars * 10).toFixed(0)}.png">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          $${(product.priceCents / 100).toFixed(2)}
        </div>

        <div class="product-quantity-container">
          <select class="quantity-selector" id="quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        <div class="product-spacer"></div>

        <div class="added-to-cart" id="added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary" id="add-to-cart-${product.id}">
          Add to Cart
        </button>
      </div>
    `;
    
    productsGrid.innerHTML += productHTML;
  });
 
  attachAddToCartListeners();
  updateCartQuantity();

  cart.forEach((item) => {
    const addedMessage = document.getElementById(`added-to-cart-${item.id}`);
    if (addedMessage) {
      addedMessage.style.opacity = '1';
    }
  });
}

function attachAddToCartListeners() {
  products.forEach((product) => {
    const addButton = document.getElementById(`add-to-cart-${product.id}`);
    const addedMessage = document.getElementById(`added-to-cart-${product.id}`);
    const quantitySelector = document.getElementById(`quantity-selector-${product.id}`);
    
    if (addButton && addedMessage && quantitySelector) {
      addButton.addEventListener('click', function() {
        const quantity = parseInt(quantitySelector.value);
        addToCart(product, quantity);
        
       
        addedMessage.style.opacity = '1';
      });
    }
  });
}


function addToCart(product, quantity) {
  let existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      image: product.image,
      priceCents: product.priceCents,
      quantity: quantity
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartQuantity();
}


function updateCartQuantity() {
  const cartQuantityElements = document.querySelectorAll('.cart-quantity');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  cartQuantityElements.forEach(element => {
    element.textContent = totalItems;
  });
}

renderProducts();

function setupSearch() {
  const searchBar = document.querySelector('.search-bar');
  const searchButton = document.querySelector('.search-button');
  
  if (!searchBar || !searchButton) return;

  searchButton.addEventListener('click', function() {
    performSearch();
  });


  searchBar.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      performSearch();
    }
  });

 
  searchBar.addEventListener('input', function() {
    performSearch();
  });
}


function performSearch() {
  const searchBar = document.querySelector('.search-bar');
  const query = searchBar.value.toLowerCase().trim();

  if (!query) {
  
    renderProducts(products);
    return;
  }


  const filtered = products.filter(product => {
    const nameMatch = product.name.toLowerCase().includes(query);
    const keywordMatch = product.keywords && product.keywords.some(kw => kw.toLowerCase().includes(query));
    return nameMatch || keywordMatch;
  });

  renderProducts(filtered);
}


document.addEventListener('DOMContentLoaded', setupSearch);
