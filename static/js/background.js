(function() {
	const images = [
		"E14-Ichikawa",
		"E1A-Morimachi",
		"E1A-ShinShizuoka",
		"E4-Urawa",
		"E6-Ishioka",
		"E6-Natori"
	];

	images.forEach(name => {
		const img = new Image();
		img.src = `/static/img/${name}-background.avif`;
	});

	function updateBackground() {
		const now = new Date();
		const dayIndex = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
		const slotIndex = Math.floor(now.getHours() / 8);
		const index = (dayIndex * 3 + slotIndex) % images.length;
		const pick = images[index];
		document.documentElement.style.setProperty("--bg-image",`url("/static/img/${pick}-background.avif")`);

		const next = new Date(now);
		next.setHours((slotIndex + 1) * 8,0,0,0);
		if(next <= now) next.setDate(next.getDate() + 1);
		setTimeout(updateBackground,next - now);
	}
	updateBackground();

	document.addEventListener("keydown",function(e) {
		if(e.altKey && (e.key === "s" || e.key === "S")) {
			e.preventDefault();

			const container = document.querySelector(".container");
			if(!container) return;
			container.classList.toggle("is-hidden");
		}
	});
})();