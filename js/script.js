let yearTxt = document.getElementById("year-txt");
let monthTxt = document.getElementById("month-txt");
let PerviousMonth = document.getElementById("pervious-month");
let nextMonth = document.getElementById("next-month");
let firstParent = document.getElementById("first-parent");
let innerContainer = document.getElementById("inner-container");
let allDays = document.getElementsByClassName("days-of-month");
let darkLightBtn = document.getElementById("dark-light-btn");
let btnToggle = document.getElementById("btn-toggle");
let weekDaysTitles = document.getElementById("week-days");

let monthsWithDays = [
  ["Jan", 31],
  ["Feb", 28],
  ["Mar", 31],
  ["Apr", 30],
  ["May", 31],
  ["Jun", 30],
  ["Jul", 31],
  ["Aug", 31],
  ["Sep", 30],
  ["Oct", 31],
  ["Nov", 30],
  ["Dec", 31],
];

let daysName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let yearNum;
let monthName;
let dayName;
let dayNum;
let monthDays;
let stringDate;
let startInjectionDay;

function definingTodayDate() {
  let now = new Date();
  stringDate = now.toDateString();
  stringDate = stringDate.split(" ");
  yearNum = +stringDate[3];
  monthName = stringDate[1];
  dayName = stringDate[0];
  dayNum = +stringDate[2];
  monthTxt.textContent = monthName;
  yearTxt.textContent = yearNum;
}
function getDaysNumInMonth() {
  monthsWithDays.forEach((ele) => {
    if (ele[0] === monthName) {
      monthDays = ele[1];
    }
  });
}

function daysInjection() {
  let startIndex = daysName.indexOf(dayName);
  console.log(startIndex);
  for (let x = dayNum; x > 0; x--) {
    if (x === 1) {
      startInjectionDay = daysName[startIndex];
      console.log(startInjectionDay);
    }
    startIndex--;
    if (startIndex < 0) {
      startIndex = daysName.length - 1;
    }
  }

  switch (startInjectionDay) {
    case "Sun":
      let sun = 0;
      for (let x = 1; x <= monthDays; x++) {
        allDays[sun].textContent = x;
        sun++;
      }
      break;
    case "Mon":
      let mon = 1;
      for (let x = 1; x <= monthDays; x++) {
        allDays[mon].textContent = x;
        mon++;
      }
      break;
    case "Tue":
      let tue = 2;
      for (let x = 1; x <= monthDays; x++) {
        allDays[tue].textContent = x;
        tue++;
      }
      break;
    case "Wed":
      let wed = 3;
      for (let x = 1; x <= monthDays; x++) {
        allDays[wed].textContent = x;
        wed++;
      }
      break;
    case "Thu":
      let thu = 4;
      for (let x = 1; x <= monthDays; x++) {
        allDays[thu].textContent = x;
        thu++;
      }
      break;
    case "Fri":
      let fri = 5;
      for (let x = 1; x <= monthDays; x++) {
        allDays[fri].textContent = x;
        fri++;
      }
      break;
    case "Sat":
      let sat = 6;
      for (let x = 1; x <= monthDays; x++) {
        allDays[sat].textContent = x;
        sat++;
      }
      break;
  }
}

function definingToday() {
  allDays = Array.from(allDays);
  allDays.forEach((ele) => {
    ele.classList.remove("today-effect");
    if (+ele.textContent === dayNum) {
      ele.style.backgroundColor = "rgb(45, 41, 102)";
      ele.style.color = "rgb(206, 193, 179)";
      ele.classList.add("today-effect");
    }
  });
}

let btnStatus = "dark";
function darkAndLightBtn() {
  event.preventDefault();
  if (btnStatus === "dark") {
    btnToggle.style.right = "0";
    btnStatus = "light";
    firstParent.style.backgroundColor = "White";
    darkLightBtn.style.border = "1px rgb(33, 37, 41) solid";
    btnToggle.style.backgroundColor = "rgb(33, 37, 41)";
    innerContainer.style.background =
      "linear-gradient(to right, rgb(235, 235, 235), rgb(204, 204, 204))";
    innerContainer.style.boxShadow = "-5px 0px 15px rgb(114, 114, 114)";
    yearTxt.classList.remove("text-light");
    yearTxt.classList.add("text-dark");
    monthTxt.classList.remove("text-light");
    monthTxt.classList.add("text-dark");
    nextMonth.classList.remove("btn-outline-light");
    PerviousMonth.classList.remove("btn-outline-light");
    nextMonth.classList.add("btn-outline-dark");
    PerviousMonth.classList.add("btn-outline-dark");
    weekDaysTitles.classList.remove("text-light");
    weekDaysTitles.classList.add("text-dark");
    allDays.forEach((ele) => {
      ele.style.backgroundColor = "White";
      ele.style.border = "1px solid black";
      ele.style.color = "rgb(33, 37, 41)";
    });
    definingToday();
    localStorage.setItem("btnStatus", btnStatus);
  } else if (btnStatus === "light") {
    btnToggle.style.right = "50%";
    btnStatus = "dark";
    firstParent.style.backgroundColor = "black";
    darkLightBtn.style.border = "1px rgb(206, 193, 179) solid";
    btnToggle.style.backgroundColor = "rgb(206, 193, 179)";
    innerContainer.style.background = "none";
    innerContainer.style.backgroundColor = "rgb(33, 37, 41)";
    innerContainer.style.boxShadow = "none";
    yearTxt.classList.remove("text-dark");
    yearTxt.classList.add("text-light");
    monthTxt.classList.remove("text-dark");
    monthTxt.classList.add("text-light");
    nextMonth.classList.remove("btn-outline-dark");
    PerviousMonth.classList.remove("btn-outline-dark");
    nextMonth.classList.add("btn-outline-light");
    PerviousMonth.classList.add("btn-outline-light");
    weekDaysTitles.classList.remove("text-dark");
    weekDaysTitles.classList.add("text-light");
    allDays.forEach((ele) => {
      ele.style.backgroundColor = "black";
      ele.style.border = "1px solid azure";
      ele.style.color = "rgb(206, 193, 179)";
    });
    definingToday();
    localStorage.setItem("btnStatus", btnStatus);
  }
}

function applyingLastStatus() {
  if (localStorage.getItem("btnStatus") !== null) {
    btnStatus = localStorage.getItem("btnStatus");
  }
  if (btnStatus === "light") {
    btnToggle.style.right = "0";
    firstParent.style.backgroundColor = "White";
    darkLightBtn.style.border = "1px rgb(33, 37, 41) solid";
    btnToggle.style.backgroundColor = "rgb(33, 37, 41)";
    innerContainer.style.background =
      "linear-gradient(to right, rgb(235, 235, 235), rgb(204, 204, 204))";
    innerContainer.style.boxShadow = "-5px 0px 15px rgb(114, 114, 114)";
    yearTxt.classList.remove("text-light");
    yearTxt.classList.add("text-dark");
    monthTxt.classList.remove("text-light");
    monthTxt.classList.add("text-dark");
    nextMonth.classList.remove("btn-outline-light");
    PerviousMonth.classList.remove("btn-outline-light");
    nextMonth.classList.add("btn-outline-dark");
    PerviousMonth.classList.add("btn-outline-dark");
    weekDaysTitles.classList.remove("text-light");
    weekDaysTitles.classList.add("text-dark");
    allDays.forEach((ele) => {
      ele.style.backgroundColor = "White";
      ele.style.border = "1px solid black";
      ele.style.color = "rgb(33, 37, 41)";
    });
    definingToday();
  } else if (btnStatus === "dark") {
    btnToggle.style.right = "50%";
    firstParent.style.backgroundColor = "black";
    darkLightBtn.style.border = "1px rgb(206, 193, 179) solid";
    btnToggle.style.backgroundColor = "rgb(206, 193, 179)";
    innerContainer.style.background = "none";
    innerContainer.style.backgroundColor = "rgb(33, 37, 41)";
    innerContainer.style.boxShadow = "none";
    yearTxt.classList.remove("text-dark");
    yearTxt.classList.add("text-light");
    monthTxt.classList.remove("text-dark");
    monthTxt.classList.add("text-light");
    nextMonth.classList.remove("btn-outline-dark");
    PerviousMonth.classList.remove("btn-outline-dark");
    nextMonth.classList.add("btn-outline-light");
    PerviousMonth.classList.add("btn-outline-light");
    weekDaysTitles.classList.remove("text-dark");
    weekDaysTitles.classList.add("text-light");
    allDays.forEach((ele) => {
      ele.style.backgroundColor = "black";
      ele.style.border = "1px solid azure";
      ele.style.color = "rgb(206, 193, 179)";
    });
    definingToday();
  }
}

definingTodayDate();
getDaysNumInMonth();
daysInjection();
definingToday();
applyingLastStatus();

darkLightBtn.addEventListener("click", darkAndLightBtn);
