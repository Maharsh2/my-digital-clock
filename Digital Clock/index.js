let is24Hour = true;  // default 24-hour format

function DigiClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = "";

  if (!is24Hour) {
    ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; 
  }

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.querySelector("#clock").textContent = 
    `${hours}:${minutes}:${seconds} ${!is24Hour ? ampm : ""}`;
}

function showDate() {
  let today = new Date();
  let date = today.getDate();
  let day = today.getDay();
  let month = today.getMonth();
  let year = today.getFullYear();

  let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  date = date < 10 ? "0" + date : date;
  document.querySelector("#date").textContent = 
    `${days[day]}, ${date} ${months[month]} ${year}`;
}

function showGreeting() {
  let hours = new Date().getHours();
  let greetText = hours < 12 ? "Good Morning!" : hours < 18 ? "Good Afternoon!" : "Good Evening!";
  document.querySelector("#greet").textContent = greetText;
}


// Toggle between 12-hour and 24-hour format

document.querySelector("#toggleFormat").addEventListener("click", function() {
  is24Hour = !is24Hour;
  this.textContent = is24Hour ? "Switch to 12-hour" : "Switch to 24-hour";
  DigiClock(); // Update immediately
});


// Toggle dark/light theme

document.querySelector("#toggleTheme").addEventListener("click", function() {
  document.body.classList.toggle("light-theme");
});

showGreeting();
showDate();
DigiClock();
setInterval(DigiClock, 1000);