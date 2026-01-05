let timer;

function calculateAge() {
  clearInterval(timer);

  const dobInput = document.getElementById("dob").value;
  if (!dobInput) return;

  const dob = new Date(dobInput);

  timer = setInterval(() => {
    const now = new Date();

    let diff = now - dob;

    let seconds = Math.floor(diff / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    let days = Math.floor(hours / 24);

    let years = Math.floor(days / 365.25);
    days -= Math.floor(years * 365.25);

    let months = Math.floor(days / 30.44);
    days -= Math.floor(months * 30.44);

    seconds %= 60;
    minutes %= 60;
    hours %= 24;

    document.getElementById("years").innerText = years;
    document.getElementById("months").innerText = months;
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

  }, 1000);
}
