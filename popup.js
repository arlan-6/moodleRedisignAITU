// popup.js - manages the popup UI

document.addEventListener("DOMContentLoaded", function () {
	const toggle = document.getElementById("redesignToggle");

	// Load saved state - Default to TRUE
	chrome.storage.local.get(["redesignEnabled"], function (result) {
		toggle.checked = result.redesignEnabled !== false;
	});

	// Save state on change
	toggle.addEventListener("change", function () {
		chrome.storage.local.set({ redesignEnabled: toggle.checked });
	});
});
