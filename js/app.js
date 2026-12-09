const themeButton = document.querySelector('#theme-toggle');
const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav');
const header = document.querySelector('.site-header');
const topButton = document.querySelector('#to-top');
const links = nav.querySelectorAll('a');
const form = document.querySelector('#contact-form');
const fields = form.querySelectorAll('[required]');
const formStatus = document.querySelector('#form-status');
const themeKey = 'sonjh0.portfolio.theme';

const state = {
  theme: 'light',
  menuOpen: false,
  errors: { name: '', email: '', message: '' },
};

try {
  if (localStorage.getItem(themeKey) === 'dark') state.theme = 'dark';
} catch {
  // 저장 공간을 사용할 수 없어도 현재 화면에서 테마를 전환할 수 있습니다.
}

const renderTheme = () => {
  const dark = state.theme === 'dark';
  document.documentElement.dataset.theme = state.theme;
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.firstElementChild.textContent = dark ? '☀' : '☾';
};

themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  renderTheme();
  try {
    localStorage.setItem(themeKey, state.theme);
  } catch {
    // 이 경우 테마 선택은 현재 페이지에서만 유지됩니다.
  }
});

const setMenu = (open) => {
  state.menuOpen = open;
  nav.classList.toggle('active', state.menuOpen);
  menuButton.setAttribute('aria-expanded', String(state.menuOpen));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  menuButton.firstElementChild.textContent = open ? '×' : '☰';
};

menuButton.addEventListener('click', () => setMenu(!state.menuOpen));
links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menuOpen) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));

const updateScroll = () => {
  if (window.scrollY >= 60) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  topButton.hidden = window.scrollY < 300;
  let current = links[0];
  links.forEach((link) => {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= header.offsetHeight + 32) {
      current = link;
    }
    link.removeAttribute('aria-current');
  });
  current.setAttribute('aria-current', 'location');
};
window.addEventListener('scroll', updateScroll, { passive: true });
topButton.addEventListener('click', () => {
  document.querySelector('.brand').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= 0.2) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const requiredMessages = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.',
};

const validateField = (field) => {
  const value = field.value.trim();
  if (!value) return requiredMessages[field.name];
  if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    return '이메일 형식을 확인해 주세요. 예: hello@example.com';
  }
  return '';
};

const renderField = (field) => {
  const message = state.errors[field.name];
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    state.errors[field.name] = validateField(field);
    renderField(field);
    formStatus.textContent = '';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  fields.forEach((field) => {
    state.errors[field.name] = validateField(field);
    renderField(field);
  });
  const firstInvalid = form.querySelector('[aria-invalid="true"]');
  if (firstInvalid) {
    formStatus.textContent = '';
    firstInvalid.focus();
    return;
  }
  formStatus.textContent = '입력 확인을 마쳤습니다. 연습용 제출이 완료되었습니다.';
});

renderTheme();
updateScroll();
document.querySelector('#year').textContent = new Date().getFullYear();
