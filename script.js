export function toggleState(value) {
  return !value;
}

export function nextFavoriteState(active) {
  return toggleState(active);
}

export function setHistoryExpanded(button, content, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  content.hidden = !expanded;
}

export function setContactOpen(panel, open) {
  panel.hidden = !open;
  panel.setAttribute('aria-hidden', String(!open));

  if (open) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

if (typeof document !== 'undefined') {
  const favoriteButton = document.querySelector('[data-favorite]');
  const historyButton = document.querySelector('[data-toggle-history]');
  const historyContent = document.querySelector('[data-history-content]');
  const contactPanel = document.querySelector('[data-contact-panel]');
  const toast = document.querySelector('[data-toast]');
  let toastTimer;

  const showToast = (message) => {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  };

  favoriteButton?.addEventListener('click', () => {
    const current = favoriteButton.getAttribute('aria-pressed') === 'true';
    const next = nextFavoriteState(current);
    favoriteButton.setAttribute('aria-pressed', String(next));
    favoriteButton.setAttribute('aria-label', next ? '찜 해제' : '찜하기');
    favoriteButton.classList.toggle('is-active', next);
    showToast(next ? '관심 차량에 저장했어요.' : '관심 차량에서 삭제했어요.');
  });

  historyButton?.addEventListener('click', () => {
    const expanded = historyButton.getAttribute('aria-expanded') === 'true';
    setHistoryExpanded(historyButton, historyContent, toggleState(expanded));
  });

  document.querySelectorAll('[data-open-contact]').forEach((button) => {
    button.addEventListener('click', () => setContactOpen(contactPanel, true));
  });

  document.querySelector('[data-close-contact]')?.addEventListener('click', () => {
    setContactOpen(contactPanel, false);
  });

  document.querySelector('[data-call]')?.addEventListener('click', () => {
    showToast('데모 화면에서는 전화 연결을 지원하지 않습니다.');
  });

  document.querySelector('.panel-action')?.addEventListener('click', () => {
    setContactOpen(contactPanel, false);
    showToast('상담 요청이 전송된 것으로 표시했습니다.');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !contactPanel?.hidden) {
      setContactOpen(contactPanel, false);
    }
  });
}
