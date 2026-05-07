(function() {
	//#region src/main.ts
	function hideRedAlert() {
		const alert = document.querySelector("[data-test-id=\"RED_ALERT\"]");
		if (alert) alert.remove();
	}
	hideRedAlert();
	new MutationObserver(() => {
		hideRedAlert();
	}).observe(document.body, {
		childList: true,
		subtree: true
	});
	//#endregion
})();
