// =========================================
// SOS EMBALAGENS - Frontend JavaScript
// =========================================

const API_BASE = 'api';
let cart = [];
let selectedPayment = 'pix';
let allProducts = [];
let filteredProducts = [];

// Elementos DOM
const productGrid = document.getElementById('product-grid');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartBadge = document.getElementById('cart-badge');
const cartTotal = document.getElementById('cart-total');
const checkoutModal = document.getElementById('checkout-modal');
const toast = document.getElementById('toast');
const catButtons = document.querySelectorAll('.cat-btn');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupEventListeners();
  updateCartUI();
});

function setupEventListeners() {
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.category;
      filterProducts(category);
    });
  });

  document.getElementById('cart-btn').addEventListener('click', () => {
    cartModal.classList.add('open');
  });

  document.getElementById('close-cart').addEventListener('click', () => {
    cartModal.classList.remove('open');
  });

  document.getElementById('checkout-close').addEventListener('click', () => {
    checkoutModal.classList.remove('open');
  });

  document.getElementById('btn-finalize').addEventListener('click', finalizeOrder);

  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedPayment = opt.dataset.payment;
    });
  });

  document.getElementById('btn-clear').addEventListener('click', clearCart);

  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('open');
  });
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) checkoutModal.classList.remove('open');
  });
}

// Carregar produtos da API
async function loadProducts() {
  showToast('Carregando produtos...', 'info');
  try {
    const response = await fetch(`${API_BASE}/get_products.php`);
    const data = await response.json();
    
    if (data.success) {
      allProducts = data.produtos;
      filteredProducts = allProducts;
      renderProducts(filteredProducts);
      renderCategories(data.categorias);
      hideToast();
    } else {
      showToast('Erro ao carregar produtos', 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Erro de conexão com o servidor', 'error');
  }
}
// Renderizar categorias
function renderCategories(categorias) {
  const categoriesContainer = document.getElementById('categories-list');
  if (!categoriesContainer) return;
  
  categorias.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn';
    btn.dataset.category = cat.id;
    btn.innerHTML = `${cat.icone} ${cat.nome}`;
    categoriesContainer.appendChild(btn);
    
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(cat.id);
    });
  });
}

// Filtrar produtos
function filterProducts(category) {
  if (category === 'todos') {
    filteredProducts = allProducts;
  } else {
    filteredProducts = allProducts.filter(p => p.categoria === category);
  }
  renderProducts(filteredProducts);
}

// Renderizar produtos
function renderProducts(produtos) {
  productGrid.innerHTML = '';
  
  produtos.forEach(produto => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        ${produto.imagem}
        ${produto.destaque ? '<span class="product-badge">Destaque</span>' : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${produto.categoria}</div>
        <div class="product-name">${produto.nome}</div>
        <div class="product-desc">${produto.descricao}</div>
      </div>
      <div class="product-footer">
        <div>
          <div class="product-price">R$ ${produto.preco.toFixed(2)}</div>
          <div class="product-unit">${produto.unidade}</div>
        </div>
        <button class="btn-buy" onclick="addToCart(${produto.id})">
          Comprar
        </button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}
// Adicionar ao carrinho
window.addToCart = function(productId) {
  const produto = allProducts.find(p => p.id === productId);
  if (!produto) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...produto, qty: 1 });
  }

  updateCartUI();
  showToast(`${produto.nome} adicionado ao carrinho!`, 'success');
  
  cartModal.classList.add('open');
};

// Remover do carrinho
window.removeFromCart = function(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
};

// Alterar quantidade
window.changeQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
};

// Atualizar UI do carrinho
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  
  cartBadge.textContent = totalItems;
  cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
  cartTotal.textContent = `R$ ${totalPrice.toFixed(2)}`;
  
  renderCartItems();
}

// Renderizar itens do carrinho
function renderCartItems() {
  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align:center; color:var(--text-light); padding:2rem;">Seu carrinho está vazio 🛒</p>';
    return;
  }
  
  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-image">${item.imagem}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nome}</div>
        <div class="cart-item-price">R$ ${item.preco.toFixed(2)} ${item.unidade}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})">Remover</button>
    `;
    cartItemsContainer.appendChild(itemEl);
  });
}

// Limpar carrinho
function clearCart() {
  if (cart.length === 0) return;
  if (!confirm('Deseja realmente limpar o carrinho?')) return;
  cart = [];
  updateCartUI();
  showToast('Carrinho limpo!', 'info');
}

// Finalizar pedido
async function finalizeOrder() {
  const nome = document.getElementById('cliente-nome').value.trim();
  const telefone = document.getElementById('cliente-telefone').value.trim();
  const endereco = document.getElementById('cliente-endereco').value.trim();
  const observacao = document.getElementById('cliente-obs').value.trim();
  
  if (!nome || !telefone || !endereco) {
    showToast('Preencha nome, telefone e endereço', 'error');
    return;
  }
  
  if (cart.length === 0) {
    showToast('Carrinho vazio!', 'error');
    return;
  }
  
  const total = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  
  const pedido = {
    id: Date.now(),
    data: new Date().toISOString(),
    cliente: { nome, telefone, endereco, observacao },
    itens: cart,
    total,
    pagamento: selectedPayment,
    status: 'novo'
  };
  
  try {
    const response = await fetch(`${API_BASE}/save_order.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pedido)
    });
    
    const result = await response.json();
    
    if (result.success) {
      const whatsappMsg = `Olá SOS EMBALAGENS! Gostaria de finalizar meu pedido #${pedido.id}. Total: R$ ${total.toFixed(2)}. Pagamento: ${selectedPayment}.`;
      const whatsappLink = `https://wa.me/5511999999999?text=${encodeURIComponent(whatsappMsg)}`;
      
      checkoutModal.classList.remove('open');
      cart = [];
      updateCartUI();
      
      showToast('Pedido enviado com sucesso!', 'success');
      
      setTimeout(() => {
        alert(`Pedido #${pedido.id} finalizado!\n\nTotal: R$ ${total.toFixed(2)}\nPagamento: ${selectedPayment}\n\nEntre em contato via WhatsApp para confirmação.`);
        window.location.href = whatsappLink;
      }, 500);
      
      document.getElementById('checkout-form').reset();
    } else {
      showToast('Erro ao finalizar pedido', 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Erro de conexão', 'error');
  }
}

// Toast notification
function showToast(message, type = 'info') {
  const toastEl = document.getElementById('toast');
  toastEl.textContent = message;
  toastEl.className = 'toast show';
  if (type === 'success') toastEl.classList.add('success');
  if (type === 'error') toastEl.classList.add('error');
  
  setTimeout(() => {
    toastEl.classList.remove('show', 'success', 'error');
  }, 3000);
}

function hideToast() {
  document.getElementById('toast').classList.remove('show');
}