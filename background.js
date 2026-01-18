chrome.webNavigation.onBeforeNavigate.addListener(
  async (details) => {
    if (details.frameId !== 0) return;

    // Check if suffix feature is enabled
    const settings = await chrome.storage.sync.get({ addSuffix: true });
    if (!settings.addSuffix) return;

    const url = new URL(details.url);
    const query = url.searchParams.get("q");

    if (!query) return;

    // Check if -ai is already at the end of the query
    if (query.trim().endsWith("-ai")) return;

    // Add -ai to the query
    const newQuery = query.trim() + " -ai";
    url.searchParams.set("q", newQuery);

    // Redirect to the modified URL
    chrome.tabs.update(details.tabId, { url: url.toString() });
  },
  {
    url: [{ hostSuffix: "google.com", pathPrefix: "/search" }]
  }
);
