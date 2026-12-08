// 바삭치킨 장바구니 공용 스크립트

var CART_KEY = 'basak_cart';

function loadCart() {
  var saved = localStorage.getItem(CART_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveCart(list) {
  localStorage.setItem(CART_KEY, JSON.stringify(list));
  updateCartCount();
}

function updateCartCount() {
  var list = loadCart();
  var totalQty = 0;
  for (var i = 0; i < list.length; i++) {
    totalQty += list[i].qty;
  }
  var countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = totalQty;
  }
}

function addToCart(name, price, optionText, qty) {
  var list = loadCart();
  var found = false;

  for (var i = 0; i < list.length; i++) {
    if (list[i].name === name && list[i].option === optionText) {
      list[i].qty += qty;
      found = true;
      break;
    }
  }

  if (!found) {
    list.push({
      name: name,
      price: price,
      option: optionText,
      qty: qty
    });
  }

  saveCart(list);
}

function removeCartItem(index) {
  var list = loadCart();
  list.splice(index, 1);
  saveCart(list);
  renderCart();
}

function renderCart() {
  var listEl = document.getElementById('cart-list');
  var totalEl = document.getElementById('cart-total');
  if (!listEl || !totalEl) return;

  var list = loadCart();
  if (list.length === 0) {
    listEl.innerHTML = '<p style="color:#a1a1aa; padding:16px 0;">장바구니가 비어 있습니다.</p>';
    totalEl.textContent = '총 0원';
    return;
  }

  var html = '';
  var totalPrice = 0;

  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var subTotal = item.price * item.qty;
    totalPrice += subTotal;

    html += '<div class="cart-item">';
    html += '  <div>';
    html += '    <strong>' + item.name + '</strong>';
    if (item.option) {
      html += '    <div style="font-size:13px; color:#a1a1aa;">' + item.option + ' · ' + item.qty + '개</div>';
    } else {
      html += '    <div style="font-size:13px; color:#a1a1aa;">' + item.qty + '개</div>';
    }
    html += '  </div>';
    html += '  <div style="text-align:right;">';
    html += '    <div style="color:#facc15; font-weight:bold;">' + subTotal.toLocaleString() + '원</div>';
    html += '    <button type="button" onclick="removeCartItem(' + i + ')" style="background:none; border:none; color:#f87171; font-size:12px; cursor:pointer;">삭제</button>';
    html += '  </div>';
    html += '</div>';
  }

  listEl.innerHTML = html;
  totalEl.textContent = '총 ' + totalPrice.toLocaleString() + '원';
}

function openCart() {
  renderCart();
  var modal = document.getElementById('cart-modal');
  if (modal) {
    modal.classList.add('open');
  }
}

function closeCart() {
  var modal = document.getElementById('cart-modal');
  if (modal) {
    modal.classList.remove('open');
  }
}

function orderCart() {
  var list = loadCart();
  if (list.length === 0) {
    alert('장바구니에 담긴 메뉴가 없습니다.');
    return;
  }
  alert('주문이 완료되었습니다! 맛있게 튀겨서 보내드리겠습니다.');
  saveCart([]);
  renderCart();
  closeCart();
}

window.addEventListener('DOMContentLoaded', function () {
  updateCartCount();
});
