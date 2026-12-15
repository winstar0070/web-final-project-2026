// 메뉴 페이지 스크립트 (카테고리 필터, 메뉴 상세 모달 및 예상 가격 계산)

let selectedPrice = 0;
let selectedHasBone = true;
let selectedQty = 1;

const detailModal = document.getElementById('detail-modal');
const detailName = document.getElementById('detail-name');
const detailDesc = document.getElementById('detail-desc');
const detailBasePrice = document.getElementById('detail-base-price');
const detailQty = document.getElementById('detail-qty');
const detailTotal = document.getElementById('detail-total');
const boneBox = document.getElementById('bone-box');
const qtyMinusBtn = document.getElementById('qty-minus');
const qtyPlusBtn = document.getElementById('qty-plus');
const detailCloseBtn = document.getElementById('detail-modal-close');
const detailConfirmBtn = document.getElementById('detail-modal-confirm');
let lastFocusedMenuBtn = null;

function filterMenu(category, activeBtn) {
	const filterBtns = document.querySelectorAll('.filter-btn');
	for (let i = 0; i < filterBtns.length; i++) {
		filterBtns[i].classList.remove('active');
	}
	activeBtn.classList.add('active');

	const cards = document.querySelectorAll('#menu-list .card');
	for (let j = 0; j < cards.length; j++) {
		if (category === 'all' || cards[j].getAttribute('data-category') === category) {
			cards[j].style.display = 'flex';
		} else {
			cards[j].style.display = 'none';
		}
	}
}

function getUnitPrice() {
	let extra = 0;
	if (selectedHasBone) {
		const radios = document.getElementsByName('bone');
		for (let i = 0; i < radios.length; i++) {
			if (radios[i].checked) {
				extra = Number(radios[i].value);
			}
		}
	}
	return selectedPrice + extra;
}

function updateDetailTotal() {
	const total = getUnitPrice() * selectedQty;
	detailTotal.textContent = total.toLocaleString('ko-KR') + '원';
}

function openDetailModal(btn) {
	lastFocusedMenuBtn = btn;
	selectedPrice = Number(btn.getAttribute('data-price'));
	selectedHasBone = btn.getAttribute('data-bone') === 'true';
	selectedQty = 1;

	detailName.textContent = btn.getAttribute('data-name');
	detailDesc.textContent = btn.getAttribute('data-desc');
	detailBasePrice.textContent = selectedPrice.toLocaleString('ko-KR') + '원';
	detailQty.textContent = selectedQty;

	boneBox.style.display = selectedHasBone ? 'block' : 'none';

	const radios = document.getElementsByName('bone');
	if (radios.length > 0) {
		radios[0].checked = true;
	}

	updateDetailTotal();
	detailModal.classList.add('open');

	if (detailCloseBtn) {
		detailCloseBtn.focus();
	}
}

function closeDetailModal() {
	detailModal.classList.remove('open');

	if (lastFocusedMenuBtn) {
		lastFocusedMenuBtn.focus();
		lastFocusedMenuBtn = null;
	}
}

function changeQty(num) {
	selectedQty += num;
	if (selectedQty < 1) {
		selectedQty = 1;
	}
	if (selectedQty > 99) {
		selectedQty = 99;
	}
	detailQty.textContent = selectedQty;
	updateDetailTotal();
}

window.addEventListener('DOMContentLoaded', function () {
	const filterBtns = document.querySelectorAll('.filter-btn');
	for (let i = 0; i < filterBtns.length; i++) {
		filterBtns[i].addEventListener('click', function () {
			filterMenu(this.getAttribute('data-filter'), this);
		});
	}

	const detailBtns = document.querySelectorAll('.menu-detail-btn');
	for (let j = 0; j < detailBtns.length; j++) {
		detailBtns[j].addEventListener('click', function () {
			openDetailModal(this);
		});
	}

	const radios = document.getElementsByName('bone');
	for (let k = 0; k < radios.length; k++) {
		radios[k].addEventListener('change', updateDetailTotal);
	}

	if (qtyMinusBtn) {
		qtyMinusBtn.addEventListener('click', function () {
			changeQty(-1);
		});
	}

	if (qtyPlusBtn) {
		qtyPlusBtn.addEventListener('click', function () {
			changeQty(1);
		});
	}

	if (detailCloseBtn) {
		detailCloseBtn.addEventListener('click', closeDetailModal);
	}

	if (detailConfirmBtn) {
		detailConfirmBtn.addEventListener('click', closeDetailModal);
	}

	if (detailModal) {
		detailModal.addEventListener('click', function (e) {
			if (e.target === detailModal) {
				closeDetailModal();
			}
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && detailModal && detailModal.classList.contains('open')) {
			closeDetailModal();
		}
	});
});
