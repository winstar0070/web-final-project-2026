// 문의하기 페이지 스크립트 (문의 폼 유효성 검사, 성공 모달, 매장 지역 필터)

const contactForm = document.getElementById('contact-form');
const successModal = document.getElementById('success-modal');
const successMessage = document.getElementById('success-message');
const successCloseBtn = document.getElementById('success-modal-close');
const successConfirmBtn = document.getElementById('success-modal-confirm');
let lastFocusedElement = null;

function setError(fieldId, hasError) {
	const box = document.getElementById(fieldId);
	if (!box) return;

	if (hasError) {
		box.classList.add('error');
	} else {
		box.classList.remove('error');
	}
}

function openSuccessModal(nameVal, typeVal) {
	if (!successModal) return;

	lastFocusedElement = document.activeElement;
	successMessage.textContent =
		nameVal + '님의 [' + typeVal + '] 접수가 완료되었습니다. 확인 후 빠르게 연락드리겠습니다.';
	successModal.classList.add('open');

	if (successConfirmBtn) {
		successConfirmBtn.focus();
	}
}

function closeSuccessModal() {
	if (!successModal) return;
	successModal.classList.remove('open');

	if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
		lastFocusedElement.focus();
		lastFocusedElement = null;
	}
}

function validateInquiry(e) {
	e.preventDefault();

	const typeVal = document.getElementById('inq-type').value;
	const nameVal = document.getElementById('inq-name').value.trim();
	const phoneVal = document.getElementById('inq-phone').value.trim();
	const emailVal = document.getElementById('inq-email').value.trim();
	const textVal = document.getElementById('inq-text').value.trim();

	const phonePattern = /^[0-9]{2,3}-[0-9]{3,4}-[0-9]{4}$|^[0-9]{9,11}$/;
	const emailPattern = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

	let isValid = true;

	if (typeVal === '') {
		setError('field-type', true);
		isValid = false;
	} else {
		setError('field-type', false);
	}

	if (nameVal === '') {
		setError('field-name', true);
		isValid = false;
	} else {
		setError('field-name', false);
	}

	if (!phonePattern.test(phoneVal)) {
		setError('field-phone', true);
		isValid = false;
	} else {
		setError('field-phone', false);
	}

	if (!emailPattern.test(emailVal)) {
		setError('field-email', true);
		isValid = false;
	} else {
		setError('field-email', false);
	}

	if (textVal.length < 5) {
		setError('field-text', true);
		isValid = false;
	} else {
		setError('field-text', false);
	}

	if (!isValid) {
		return;
	}

	contactForm.reset();
	openSuccessModal(nameVal, typeVal);
}

function filterStores(region, activeBtn) {
	const filterBtns = document.querySelectorAll('.filter-btn');
	for (let i = 0; i < filterBtns.length; i++) {
		filterBtns[i].classList.remove('active');
	}
	activeBtn.classList.add('active');

	const cards = document.querySelectorAll('#store-list .card');
	for (let j = 0; j < cards.length; j++) {
		if (region === 'all' || cards[j].getAttribute('data-region') === region) {
			cards[j].style.display = 'flex';
		} else {
			cards[j].style.display = 'none';
		}
	}
}

window.addEventListener('DOMContentLoaded', function () {
	if (contactForm) {
		contactForm.addEventListener('submit', validateInquiry);

		const fields = [
			{ inputId: 'inq-type', fieldId: 'field-type', eventName: 'change' },
			{ inputId: 'inq-name', fieldId: 'field-name', eventName: 'input' },
			{ inputId: 'inq-phone', fieldId: 'field-phone', eventName: 'input' },
			{ inputId: 'inq-email', fieldId: 'field-email', eventName: 'input' },
			{ inputId: 'inq-text', fieldId: 'field-text', eventName: 'input' }
		];

		for (let i = 0; i < fields.length; i++) {
			const inputEl = document.getElementById(fields[i].inputId);
			const fieldId = fields[i].fieldId;
			if (inputEl) {
				inputEl.addEventListener(fields[i].eventName, function () {
					setError(fieldId, false);
				});
			}
		}
	}

	if (successCloseBtn) {
		successCloseBtn.addEventListener('click', closeSuccessModal);
	}

	if (successConfirmBtn) {
		successConfirmBtn.addEventListener('click', closeSuccessModal);
	}

	if (successModal) {
		successModal.addEventListener('click', function (e) {
			if (e.target === successModal) {
				closeSuccessModal();
			}
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && successModal && successModal.classList.contains('open')) {
			closeSuccessModal();
		}
	});

	const filterBtns = document.querySelectorAll('.filter-btn');
	for (let j = 0; j < filterBtns.length; j++) {
		filterBtns[j].addEventListener('click', function () {
			filterStores(this.getAttribute('data-region-filter'), this);
		});
	}
});
