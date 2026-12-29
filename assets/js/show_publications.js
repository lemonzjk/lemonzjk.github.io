function filterPublications(event, type) {
  const normalizedType = type === 'list' ? 'list' : 'core';
  const buttons = document.querySelectorAll('.pub-button');
  const coreView = document.querySelector('[data-publication-view="core"]');
  const listView = document.querySelector('[data-publication-view="list"]');

  buttons.forEach((button) => {
    button.classList.remove('active');
    button.setAttribute('aria-selected', 'false');
  });

  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
    event.currentTarget.setAttribute('aria-selected', 'true');
  } else if (buttons.length) {
    const activeIndex = normalizedType === 'list' ? 1 : 0;
    if (buttons[activeIndex]) {
      buttons[activeIndex].classList.add('active');
      buttons[activeIndex].setAttribute('aria-selected', 'true');
    }
  }

  if (coreView) {
    coreView.hidden = normalizedType === 'list';
  }

  if (listView) {
    listView.hidden = normalizedType !== 'list';
  }
}

function showPublications(type) {
  filterPublications(null, type);
}

document.addEventListener('DOMContentLoaded', () => {
  filterPublications(null, 'core');
});
