<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SOS EMBALAGENS - Distribuidora de Embalagens e Frios</title>
  <meta name="description" content="SOS EMBALAGENS - Distribuidora de embalagens, sacolas, frios e muito mais. Entrega rápida, Pix e WhatsApp.">
  <link rel="stylesheet" href="css/style.css">
  <meta name="theme-color" content="#FF4500">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="SOS EMBALAGENS">
  <link rel="manifest" href="manifest.json">
</head>
<body>

  <!-- Elementos decorativos de fundo -->
  <div class="bg-shape shape-1"></div>
  <div class="bg-shape shape-2"></div>
  <div class="bg-shape shape-3"></div>

  <!-- Header -->
  <header>
    <div class="logo-container">
      <div class="logo-img">📦</div>
      <div class="logo-text">
        <h1>SOS EMBALAGENS</h1>
        <p>Distribuidora de Embalagens & Frios</p>
      </div>
    </div>

    <button class="cart-btn" id="cart-btn">
      🛒 Carrinho <span class="cart-badge" id="cart-badge">0</span>
    </button>
  </header>

  <!-- Hero Section -->
  <section class="hero">
    <h2>SOS EMBALAGENS</h2>
    <p>Distribuidora de embalagens, sacolas, frios e muito mais. Qualidade e entrega rápida para o seu negócio.</p>
    <div class="hero-actions">
      <a href="https://wa.me/5511999999999" class="btn-whatsapp" target="_blank">
        💬 Falar no WhatsApp
      </a>
      <button class="btn-order" onclick="document.getElementById('cart-btn').click()">
        🛒 Ver Carrinho
      </button>
    </div>
  </section>

  <!-- Info Bar: Telefone, WhatsApp, Pix, Localização -->
  <section class="info-bar">
    <div class="info-item">
      <span class="icon">📍</span>
      <span>São Paulo, SP</span>
    </div>
    <div class="info-item">
      <span class="icon">📞</span>
      <a href="tel:5511999999999">(11) 9999-9999</a>
    </div>
    <div class="info-item">
      <span class="icon">💬</span>
      <a href="https://wa.me/5511999999999" target="_blank">WhatsApp</a>
    </div>
    <div class="info-item">
      <span class="icon">💳</span>
      <span>Pix Aceito</span>
    </div>
  </section>

  <!-- Categorias -->
  <section class="categories">
    <button class="cat-btn active" data-category="todos">🏷️ Todos</button>
    <div id="categories-list"></div>
  </section>

  <!-- Produtos -->
  <section class="products-section">
    <div class="section-title">
      📦 Produtos em Destaque
    </div>
    <div class="product-grid" id="product-grid">
      <!-- Produtos carregados via JS -->
    </div>
  </section>

  <!-- Modal Carrinho -->
  <div class="cart-modal" id="cart-modal">
    <div class="cart-header">
      <h3>🛒 Meu Carrinho</h3>
      <button class="close-cart" id="close-cart">×</button>
    </div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-footer">
      <div class="cart-total">
        <span>Total:</span>
        <span id="cart-total">R$ 0,00</span>
      </div>
      <div class="cart-actions">
        <button class="btn-checkout" id="btn-checkout" onclick="document.getElementById('checkout-modal').classList.add('open')">
          💰 Finalizar Pedido
        </button>
        <button class="btn-clear" id="btn-clear">🗑️ Limpar Carrinho</button>
      </div>
    </div>
  </div>

  <!-- Modal Checkout -->
  <div class="checkout-modal" id="checkout-modal">
    <div class="checkout-panel">
      <div class="checkout-header">
        <h3>📋 Finalizar Pedido</h3>
        <button class="checkout-close" id="checkout-close">×</button>
      </div>
      <div class="checkout-body">
        <form id="checkout-form">
          <div class="form-group">
            <label>Nome completo</label>
            <input type="text" id="cliente-nome" placeholder="Seu nome" required>
          </div>
          <div class="form-group">
            <label>Telefone</label>
            <input type="tel" id="cliente-telefone" placeholder="(11) 99999-9999" required>
          </div>
          <div class="form-group">
            <label>Endereço para entrega</label>
            <input type="text" id="cliente-endereco" placeholder="Rua, número, bairro" required>
          </div>
          <div class="form-group">
            <label>Observações (opcional)</label>
            <textarea id="cliente-obs" rows="2" placeholder="Ex: entrega na portaria..."></textarea>
          </div>

          <div style="margin-bottom: 1rem;">
            <label style="font-weight:600; margin-bottom:6px; display:block; color:var(--text);">Forma de pagamento</label>
            <div class="payment-methods">
              <label class="payment-option selected" data-payment="pix">
                <input type="radio" name="pagamento" value="pix" checked>
                <span>💳 Pix</span>
              </label>
              <label class="payment-option" data-payment="dinheiro">
                <input type="radio" name="pagamento" value="dinheiro">
                <span>💵 Dinheiro</span>
              </label>
            </div>
          </div>

          <button type="button" class="btn-finalize" id="btn-finalize">✅ Confirmar Pedido</button>
        </form>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div class="toast" id="toast"></div>

  <script src="js/app.js"></script>
</body>
</html>