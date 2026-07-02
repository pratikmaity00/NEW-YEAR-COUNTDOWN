let day = document.getElementById("day");
let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

const newYear = new Date("Jan 1, 2027 00:00:00").getTime();

updation();

function updation() {
  const nowTime = new Date().getTime();

  const timeGap = newYear - nowTime;

  if (timeGap <= 0) {
    day.textContent = 0;
    hrs.textContent = 0;
    min.textContent = 0;
    sec.textContent = 0;
    return;
  }

  const second = 1000;
  const minitues = second * 60;
  const hours = minitues * 60;
  const days = hours * 24;

  const d = Math.floor(timeGap / days);
  const h = Math.floor((timeGap % days) / hours);
  const displayHours = h === 0 && d > 0 ? 24 : h;
  const m = Math.floor((timeGap % hours) / minitues);
  const s = Math.floor((timeGap % minitues) / second);

  day.textContent = d;
  hrs.textContent = displayHours;
  min.textContent = m;
  sec.textContent = s;

  setTimeout(() => {
    updation();
  }, 1000);
}
