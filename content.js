// content.js
(function () {
  const toggleTheme = (enabled) => {
    if (enabled) {
      document.documentElement.classList.add("lms-plus");
      document.querySelectorAll('.block').forEach(block => block.classList.add('lms-plus-block'));
    } else {
      document.documentElement.classList.remove("lms-plus");
      document.querySelectorAll('.block').forEach(block => block.classList.remove('lms-plus-block'));
    }
  };

  // Initial check - Default to TRUE
  chrome.storage.local.get(["redesignEnabled"], function (result) {
    const enabled = result.redesignEnabled !== false;
    toggleTheme(enabled);
  });

  // Listen for changes
  chrome.storage.onChanged.addListener(function (changes, namespace) {
    if (namespace === 'local' && changes.redesignEnabled) {
      toggleTheme(changes.redesignEnabled.newValue);
    }
  });

  // (optional) only on Dashboard:
  // if (!document.body.id.includes("page-my-index")) return;
})();