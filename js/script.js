let yearTxt = document.getElementById("year-txt");
let monthTxt = document.getElementById("month-txt");
let perviousYear = document.getElementById("pervious-year");
let nextYear = document.getElementById("next-year");
let PerviousMonth = document.getElementById("pervious-month");
let nextMonth = document.getElementById("next-month");
// days
let sunday1 = document.getElementById("sunday1");
let monday1 = document.getElementById("monday1");
let tuesday1 = document.getElementById("tuesday1");
let wednesday1 = document.getElementById("wednesday1");
let thursday1 = document.getElementById("thursday1");
let friday1 = document.getElementById("friday1");
let saturday1 = document.getElementById("saturday1");
let sunday2 = document.getElementById("sunday2");
let monday2 = document.getElementById("monday2");
let tuesday2 = document.getElementById("tuesday2");
let wednesday2 = document.getElementById("wednesday2");
let thursday2 = document.getElementById("thursday2");
let friday2 = document.getElementById("friday2");
let saturday2 = document.getElementById("saturday2");
let sunday3 = document.getElementById("sunday3");
let monday3 = document.getElementById("monday3");
let tuesday3 = document.getElementById("tuesday3");
let wednesday3 = document.getElementById("wednesday3");
let thursday3 = document.getElementById("thursday3");
let friday3 = document.getElementById("friday3");
let saturday3 = document.getElementById("saturday3");
let sunday4 = document.getElementById("sunday4");
let monday4 = document.getElementById("monday4");
let tuesday4 = document.getElementById("tuesday4");
let wednesday4 = document.getElementById("wednesday4");
let thursday4 = document.getElementById("thursday4");
let friday4 = document.getElementById("friday4");
let saturday4 = document.getElementById("saturday4");
let sunday5 = document.getElementById("sunday5");
let monday5 = document.getElementById("monday5");
let tuesday5 = document.getElementById("tuesday5");
let wednesday5 = document.getElementById("wednesday5");
let thursday5 = document.getElementById("thursday5");
let friday5 = document.getElementById("friday5");
let saturday5 = document.getElementById("saturday5");
let sunday6 = document.getElementById("sunday6");
let monday6 = document.getElementById("monday6");
let tuesday6 = document.getElementById("tuesday6");
let wednesday6 = document.getElementById("wednesday6");
let thursday6 = document.getElementById("thursday6");
let friday6 = document.getElementById("friday6");
let saturday6 = document.getElementById("saturday6");

// This array for defining how many days for each month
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

// these are days in html tags which I will inject values in it

const daysOfMonth = [
  sunday1,
  monday1,
  tuesday1,
  wednesday1,
  thursday1,
  friday1,
  saturday1,
  sunday2,
  monday2,
  tuesday2,
  wednesday2,
  thursday2,
  friday2,
  saturday2,
  sunday3,
  monday3,
  tuesday3,
  wednesday3,
  thursday3,
  friday3,
  saturday3,
  sunday4,
  monday4,
  tuesday4,
  wednesday4,
  thursday4,
  friday4,
  saturday4,
  sunday5,
  monday5,
  tuesday5,
  wednesday5,
  thursday5,
  friday5,
  saturday5,
  sunday6,
  monday6,
  tuesday6,
  wednesday6,
  thursday6,
  friday6,
  saturday6,
];

// These variables and function are for getting today's day num, name
let yearNum;
let monthName;
let dayName;
let dayNum;
let monthDays;
let firstDayInMonth;
let stringDate;
function definingTodayDate() {
  let now = new Date();
  stringDate = now.toDateString();
  stringDate = stringDate.split(" ");
  console.log(stringDate);
  yearNum = stringDate[3];
  monthName = stringDate[1];
  dayName = stringDate[0];
  dayNum = stringDate[2];
  monthTxt.textContent = monthName;
  yearTxt.textContent = yearNum;
}

definingTodayDate();

//getting the first day (Sunday, Monday, ....) in month
function getFirstDay() {
  if (dayNum - 28 > 0) {
    firstDayInMonth = dayNum - 28;
  } else if (dayNum - 21 > 0) {
    firstDayInMonth = dayNum - 21;
  } else if (dayNum - 14 > 0) {
    firstDayInMonth = dayNum - 14;
  } else if (dayNum - 7 > 0) {
    firstDayInMonth = dayNum - 7;
  } else {
    firstDayInMonth = dayNum;
  }
}
getFirstDay();

function getDaysNumInMonth() {
  monthsWithDays.forEach((ele) => {
    if (ele[0] === monthName) {
      monthDays = ele[1];
    }
  });
}
getDaysNumInMonth();

let startIndex;
switch (dayName) {
  case "Sun":
    if (firstDayInMonth > 1) {
      startIndex = daysOfMonth.indexOf(sunday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(sunday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(sunday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(sunday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Mon":
    if (firstDayInMonth > 2) {
      startIndex = daysOfMonth.indexOf(monday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(monday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(monday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(monday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Tue":
    if (firstDayInMonth > 3) {
      startIndex = daysOfMonth.indexOf(tuesday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(tuesday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(tuesday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(tuesday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Wed":
    if (firstDayInMonth > 4) {
      startIndex = daysOfMonth.indexOf(wednesday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(wednesday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(wednesday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(wednesday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Thu":
    if (firstDayInMonth > 5) {
      startIndex = daysOfMonth.indexOf(thursday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(thursday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(thursday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(thursday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Fri":
    if (firstDayInMonth > 6) {
      startIndex = daysOfMonth.indexOf(friday2);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(friday2);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
        startIndex--;
      }
    } else {
      startIndex = daysOfMonth.indexOf(friday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(friday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
  case "Sat":
    if (firstDayInMonth > 7) {
      // This condition is canceled because no way first Saturday in month can come as more than 7th of the month
      //-------------------------------------------------------------
      // startIndex = daysOfMonth.indexOf(saturday2);
      // for (let x = firstDayInMonth; x <= monthDays; x++) {
      //   daysOfMonth[startIndex].textContent = x;
      //   startIndex++;
      // }
      // startIndex = daysOfMonth.indexOf(saturday2);
      // startIndex--;
      // for (let y = firstDayInMonth - 1; y > 0; y--) {
      //   daysOfMonth[startIndex].textContent = y;
      //   startIndex--;
      // }
    } else {
      startIndex = daysOfMonth.indexOf(saturday1);
      for (let x = firstDayInMonth; x <= monthDays; x++) {
        daysOfMonth[startIndex].textContent = x;
        startIndex++;
      }
      startIndex = daysOfMonth.indexOf(saturday1);
      startIndex--;
      for (let y = firstDayInMonth - 1; y > 0; y--) {
        daysOfMonth[startIndex].textContent = y;
      }
    }
    break;
}
