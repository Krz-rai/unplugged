// Track elements we've already counted to avoid double-counting
const countedElements = new WeakSet();

// Increment the blocked counter in storage
function incrementBlockedCount() {
  chrome.storage.sync.get({ aiOverviewsBlocked: 0 }, (data) => {
    chrome.storage.sync.set({ aiOverviewsBlocked: data.aiOverviewsBlocked + 1 });
  });
}

// Check settings and apply appropriate class
chrome.storage.sync.get({ hideAIMode: true }, (settings) => {
  if (settings.hideAIMode) {
    document.documentElement.classList.add('hide-ai-mode');
    document.documentElement.classList.remove('show-ai-mode');
    hideAIElements();
  } else {
    document.documentElement.classList.add('show-ai-mode');
    document.documentElement.classList.remove('hide-ai-mode');
  }
});

// Listen for setting changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.hideAIMode) {
    if (changes.hideAIMode.newValue) {
      document.documentElement.classList.add('hide-ai-mode');
      document.documentElement.classList.remove('show-ai-mode');
      hideAIElements();
    } else {
      document.documentElement.classList.add('show-ai-mode');
      document.documentElement.classList.remove('hide-ai-mode');
      showAIElements();
    }
  }
});

function hideAIElements() {
  // Selectors for AI Mode links (not counted as AI Overviews)
  const aiModeSelectors = [
    'a[href*="udm=50"]',
    'a[href*="ai_mode"]'
  ];

  // Selectors for actual AI Overviews (counted)
  const aiOverviewSelectors = [
    'div[data-attrid="AIOverview"]',
    'div[jsname="N760b"]'
  ];

  // Also search by text content for dynamic elements
  document.querySelectorAll('a, div[role="tab"], div[role="listitem"]').forEach((el) => {
    const text = el.textContent.trim();
    if (text === 'AI Mode' || text === 'AI Overview') {
      el.style.display = 'none';
      if (el.parentElement && el.parentElement.children.length === 1) {
        el.parentElement.style.display = 'none';
      }
    }
  });

  // Hide AI Mode links (no counting)
  aiModeSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.style.display = 'none';
    });
  });

  // Hide AI Overviews and count them
  aiOverviewSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (el.style.display !== 'none') {
        el.style.display = 'none';
        // Only count if we haven't counted this element before
        if (!countedElements.has(el)) {
          countedElements.add(el);
          incrementBlockedCount();
        }
      }
    });
  });
}

function showAIElements() {
  document.querySelectorAll('[style*="display: none"]').forEach((el) => {
    const text = el.textContent.trim();
    if (text === 'AI Mode' || text === 'AI Overview' ||
        el.matches('a[href*="udm=50"], a[href*="ai_mode"]')) {
      el.style.display = '';
      if (el.parentElement) {
        el.parentElement.style.display = '';
      }
    }
  });
}

// Observer for dynamically loaded content
const observer = new MutationObserver(() => {
  chrome.storage.sync.get({ hideAIMode: true }, (settings) => {
    if (settings.hideAIMode) {
      hideAIElements();
    }
  });
});

// Start observing once DOM is ready
if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
} else {
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

// Stop observing after 10 seconds
setTimeout(() => observer.disconnect(), 10000);
