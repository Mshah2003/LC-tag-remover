function hideDifficultyTags() {
  const selectors = [
    '[class*="difficulty-easy"]',
    '[class*="difficulty-medium"]',
    '[class*="difficulty-hard"]',
    '[class*="diff-easy"]',
    '[class*="diff-medium"]',
    '[class*="diff-hard"]',
    '.difficulty',
    '[data-difficulty]',
    'div[class*="text-difficulty"]',
    'span[class*="text-difficulty"]',
    'div[role="cell"]:has([class*="difficulty"])',
    'div:has(> [class*="difficulty"])',
  ];

  selectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      const text = el.textContent.toLowerCase();
      if (text.includes('easy') || text.includes('medium') || text.includes('hard')) {
        el.style.display = 'none';
        el.setAttribute('data-difficulty-hidden', 'true');
      }
    });
  });

  document.querySelectorAll('.relative.inline-flex').forEach(el => {
    const text = el.textContent.toLowerCase();
    if (text.includes('easy') || text.includes('medium') || text.includes('hard') || text === 'n/a') {
      el.style.display = 'none';
      el.setAttribute('data-difficulty-hidden', 'true');
    }
  });
}

hideDifficultyTags();

const observer = new MutationObserver((mutations) => {
  hideDifficultyTags();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

window.addEventListener('load', hideDifficultyTags);
document.addEventListener('DOMContentLoaded', hideDifficultyTags);

let checkCount = 0;
const intervalId = setInterval(() => {
  hideDifficultyTags();
  checkCount++;
  if (checkCount >= 10) {
    clearInterval(intervalId);
  }
}, 500);