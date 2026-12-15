// 바삭치킨 공통 스크립트 (다크모드 토글, 모바일 햄버거 메뉴, AOS 초기화)

const darkModeBtn = document.getElementById('dark-mode-btn');
const hamburgerBtn = document.getElementById('hamburger-btn');
const gnb = document.getElementById('gnb');

function toggleDarkMode() {
	document.body.classList.toggle('dark-mode');

	if (document.body.classList.contains('dark-mode')) {
		darkModeBtn.textContent = '라이트모드';
		darkModeBtn.setAttribute('aria-pressed', 'true');
	} else {
		darkModeBtn.textContent = '다크모드';
		darkModeBtn.setAttribute('aria-pressed', 'false');
	}
}

function toggleMobileMenu() {
	gnb.classList.toggle('open');
	hamburgerBtn.classList.toggle('active');

	const isOpen = gnb.classList.contains('open');
	hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
	hamburgerBtn.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
}

function closeMobileMenu() {
	if (!gnb || !hamburgerBtn) return;
	gnb.classList.remove('open');
	hamburgerBtn.classList.remove('active');
	hamburgerBtn.setAttribute('aria-expanded', 'false');
	hamburgerBtn.setAttribute('aria-label', '메뉴 열기');
}

if (darkModeBtn) {
	darkModeBtn.addEventListener('click', toggleDarkMode);
}

if (hamburgerBtn && gnb) {
	hamburgerBtn.addEventListener('click', toggleMobileMenu);

	const menuLinks = gnb.querySelectorAll('a');
	for (let i = 0; i < menuLinks.length; i++) {
		menuLinks[i].addEventListener('click', closeMobileMenu);
	}

	window.addEventListener('resize', function () {
		if (window.innerWidth > 768) {
			closeMobileMenu();
		}
	});

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && gnb.classList.contains('open')) {
			closeMobileMenu();
			hamburgerBtn.focus();
		}
	});
}

window.addEventListener('DOMContentLoaded', function () {
	if (typeof AOS !== 'undefined') {
		AOS.init({
			duration: 700,
			once: true
		});
	} else {
		const aosElements = document.querySelectorAll('[data-aos]');
		for (let i = 0; i < aosElements.length; i++) {
			aosElements[i].removeAttribute('data-aos');
		}
	}
});
