const startDate = new Date("2026-03-16T00:00:00");
const endDate = new Date("2026-03-27T00:00:00");

const timerCard = document.querySelector(".timer-card");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");

function pad(value) {
	return String(value).padStart(2, "0");
}

function updateCountdown() {
	const now = new Date();
	const remaining = endDate.getTime() - now.getTime();
	const totalDuration = endDate.getTime() - startDate.getTime();
	const elapsed = now.getTime() - startDate.getTime();
	const progress = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);

	progressEl.style.width = `${progress}%`;

	if (remaining <= 0) {
		daysEl.textContent = "00";
		hoursEl.textContent = "00";
		minutesEl.textContent = "00";
		secondsEl.textContent = "00";
		statusEl.textContent = "mielenrauha saavutettu";
		timerCard.classList.add("complete");
		progressEl.style.width = "100%";
		return;
	}

	const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
	const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
	const minutes = Math.floor((remaining / (1000 * 60)) % 60);
	const seconds = Math.floor((remaining / 1000) % 60);

	daysEl.textContent = pad(days);
	hoursEl.textContent = pad(hours);
	minutesEl.textContent = pad(minutes);
	secondsEl.textContent = pad(seconds);
	statusEl.textContent = "";
}

updateCountdown();
setInterval(updateCountdown, 1000);
