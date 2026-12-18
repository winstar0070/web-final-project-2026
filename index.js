// 메인 페이지 스크립트 (Swiper 히어로 슬라이더, 이벤트 상세 모달)

const eventModal = document.getElementById('event-modal');
const eventModalTitle = document.getElementById('event-modal-title');
const eventModalPeriod = document.getElementById('event-modal-period');
const eventModalDesc = document.getElementById('event-modal-desc');
const eventModalNote = document.getElementById('event-modal-note');
const eventCloseBtn = document.getElementById('event-modal-close');
const eventConfirmBtn = document.getElementById('event-modal-confirm');
let lastFocusedEventBtn = null;

function openEventModal(btn) {
	if (!eventModal) return;

	lastFocusedEventBtn = btn;
	eventModalTitle.textContent = btn.getAttribute('data-title');
	eventModalPeriod.textContent = btn.getAttribute('data-period');
	eventModalDesc.textContent = btn.getAttribute('data-desc');
	eventModalNote.textContent = btn.getAttribute('data-note');
	eventModal.classList.add('open');

	if (eventConfirmBtn) {
		eventConfirmBtn.focus();
	}
}

function closeEventModal() {
	if (!eventModal) return;
	eventModal.classList.remove('open');

	if (lastFocusedEventBtn) {
		lastFocusedEventBtn.focus();
		lastFocusedEventBtn = null;
	}
}

window.addEventListener('DOMContentLoaded', function () {
	if (typeof Swiper !== 'undefined') {
		new Swiper('.hero-swiper', {
			loop: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false
			},
			pagination: {
				el: '.swiper-pagination',
				clickable: true
			},
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			}
		});
	}

	const eventBtns = document.querySelectorAll('.event-modal-btn');
	for (let i = 0; i < eventBtns.length; i++) {
		eventBtns[i].addEventListener('click', function () {
			openEventModal(this);
		});
	}

	if (eventCloseBtn) {
		eventCloseBtn.addEventListener('click', closeEventModal);
	}

	if (eventConfirmBtn) {
		eventConfirmBtn.addEventListener('click', closeEventModal);
	}

	if (eventModal) {
		eventModal.addEventListener('click', function (e) {
			if (e.target === eventModal) {
				closeEventModal();
			}
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && eventModal && eventModal.classList.contains('open')) {
			closeEventModal();
		}
	});
});
