const ML_PER_AI_OVERVIEW = 0.26;
const DROPS_PER_ML = 20; // ~20 drops per ml
const ML_PER_GLASS = 250;

// Format water saved display based on amount
function formatWaterSaved(ml) {
  if (ml < 5) {
    const drops = Math.round(ml * DROPS_PER_ML);
    return `~${drops} drop${drops !== 1 ? 's' : ''} saved`;
  } else if (ml < 250) {
    const drops = Math.round(ml * DROPS_PER_ML);
    return `~${ml.toFixed(1)}ml saved (~${drops} drops)`;
  } else {
    const glasses = (ml / ML_PER_GLASS).toFixed(1);
    return `~${glasses} glass${glasses !== '1.0' ? 'es' : ''} of water saved`;
  }
}

// Update stats display
function updateStats(count) {
  document.getElementById('blockedCount').textContent = count;
  const waterMl = count * ML_PER_AI_OVERVIEW;
  document.getElementById('waterSaved').textContent = formatWaterSaved(waterMl);
}

// Load saved settings and stats
chrome.storage.sync.get({ hideAIMode: true, aiOverviewsBlocked: 0 }, (data) => {
  document.getElementById('hideAIMode').checked = data.hideAIMode;
  updateStats(data.aiOverviewsBlocked);
});

// Listen for storage changes to update stats in real-time
chrome.storage.onChanged.addListener((changes) => {
  if (changes.aiOverviewsBlocked) {
    updateStats(changes.aiOverviewsBlocked.newValue);
  }
});

// Save settings on change
document.getElementById('hideAIMode').addEventListener('change', (e) => {
  chrome.storage.sync.set({ hideAIMode: e.target.checked });
});
