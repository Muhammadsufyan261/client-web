// js/main.js
// Simple advanced cart using localStorage.
// Works with products.html buttons that have data-name and data-price attributes.

(function(){
  const CART_KEY = 'sf_cart_v1';

  function getCart(){
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch(e){ return []; }
  }
  function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }

  function updateCartCount(){
    const cart = getCart();
    const count = cart.reduce((s,i)=>s + Number(i.quantity), 0);
    document.querySelectorAll('#cart-count').forEach(el=> el.textContent = count);
  }

  function findInCart(cart, name, price){
    return cart.find(item => item.name === name && Number(item.price) === Number(price));
  }

  // Add to cart buttons
  function wireAddButtons(){
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      // ensure only wired once
      if(btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', (e)=>{
        const name = btn.dataset.name || btn.closest('.product-card')?.querySelector('h6')?.textContent || 'Product';
        const price = Number(btn.dataset.price || btn.closest('.product-card')?.querySelector('.price')?.dataset.price || 0);
        const img = btn.closest('.product-card')?.querySelector('img')?.getAttribute('src') || '';

        const cart = getCart();
        const existing = findInCart(cart, name, price);
        if(existing){
          existing.quantity = Number(existing.quantity) + 1;
        } else {
          cart.push({ name, price, img, quantity: 1 });
        }
        saveCart(cart);

        // small feedback
        btn.classList.add('btn-success');
        btn.textContent = 'Added';
        setTimeout(()=>{
          btn.classList.remove('btn-success');
          btn.textContent = 'Add to Cart';
        },800);
      });
    });
  }

  // Render cart page (for cart.html)
  function renderCartPage(){
    const container = document.getElementById('cart-container');
    if(!container) return;
    const cart = getCart();
    if(cart.length === 0){
      container.innerHTML = '<div class="alert alert-light">Your cart is empty. <a href="products.html">Shop now</a></div>';
      return;
    }

    let html = '<div class="table-responsive"><table class="table align-middle"><thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th><th></th></tr></thead><tbody>';
    let grand = 0;
    cart.forEach((it, idx)=>{
      const total = it.price * it.quantity;
      grand += total;
      html += `<tr data-index="${idx}"><td class="d-flex align-items-center"><img src="${it.img}" width="60" class="me-3 rounded">${it.name}</td><td>Rs. ${Number(it.price).toLocaleString()}</td><td><input type="number" min="1" value="${it.quantity}" class="form-control form-control-sm cart-qty" style="width:90px"></td><td>Rs. ${total.toLocaleString()}</td><td><button class="btn btn-sm btn-danger remove-item">Remove</button></td></tr>`;
    });
    html += `</tbody></table></div><div class="d-flex justify-content-end align-items-center gap-3"><div><strong>Grand total:</strong> Rs. ${grand.toLocaleString()}</div><div><button id="checkoutBtn" class="btn btn-success">Checkout via WhatsApp</button></div></div>`;
    container.innerHTML = html;

    // wire qty change
    container.querySelectorAll('.cart-qty').forEach((input)=>{
      input.addEventListener('change', (e)=>{
        const tr = e.target.closest('tr'); const idx = Number(tr.dataset.index);
        const q = Math.max(1, parseInt(e.target.value) || 1);
        const cart = getCart(); cart[idx].quantity = q; saveCart(cart); renderCartPage();
      });
    });
    container.querySelectorAll('.remove-item').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const tr = e.target.closest('tr'); const idx = Number(tr.dataset.index);
        const cart = getCart(); cart.splice(idx,1); saveCart(cart); renderCartPage();
      });
    });

    document.getElementById('checkoutBtn').addEventListener('click', ()=>{
      const cart = getCart();
      const lines = ['Order from S.F Mobile Accessories:'];
      let total = 0;
      cart.forEach(it => { lines.push(`${it.name} x${it.quantity} = Rs.${(it.price*it.quantity).toLocaleString()}`); total += it.price*it.quantity; });
      lines.push(`Grand total: Rs.${total.toLocaleString()}`);
      const text = encodeURIComponent(lines.join('\n') + '\n\nPlease confirm delivery details (name, address & phone).');
      const wa = `https://wa.me/923482217045?text=${text}`;
      window.open(wa, '_blank');
    });
  }

  // Contact form wiring (contact.html)
  function wireContact(){
    const btn = document.getElementById('contactSend');
    if(!btn) return;
    btn.addEventListener('click', ()=>{
      const name = document.getElementById('cname').value || '';
      const phone = document.getElementById('cphone').value || '';
      const msg = document.getElementById('cmsg').value || '';
      const text = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nMessage: ${msg}`);
      window.open('https://wa.me/923482217045?text=' + text, '_blank');
    });
  }

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', ()=>{
    wireAddButtons();
    updateCartCount();
    renderCartPage();
    wireContact();
  });

  // For pages dynamically changed later, expose a small helper
  window.sf_reload_add_buttons = wireAddButtons;
})();
