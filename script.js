function openfeature() {
  let allElem = document.querySelectorAll(".elem .right-arrow");
  let fullElemPage = document.querySelectorAll(".fullElem");
  let backbtn = document.querySelectorAll(".back");

  allElem.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = "block";
    });
  });

  backbtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}

openfeature();

function todoList() {
  let form = document.querySelector("form");
  let taskinput = document.querySelector(".taskinput");
  let taskDetail = document.querySelector("form textarea");
  let checkbox = document.querySelector("#check");

  let currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");
    sum = "";
    currentTask.forEach(function (elem, idx) {
      sum += `<div class="task">
                        <h5>${elem.task} <span class="${elem.imp}">imp</span></h5>
                        <button id=${idx}>Mark as completed</button>
                    </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (taskinput.value.length > 0) {
      currentTask.push({
        task: taskinput.value,
        Details: taskDetail.value,
        imp: checkbox.checked,
      });
    } else {
      alert("Fill input task");
    }

    taskinput.value = "";
    taskDetail.value = "";
    renderTask();
  });
}
todoList();

function dailyPlanner() {
  let dailyPlanData = JSON.parse(localStorage.getItem("dailyPlanData")) || {};

  let hours = Array.from({ length: 19 }, function (_, idx) {
    return `${6 + idx}:00 - ${7 + idx}:00`;
  });

  Wholehours = "";
  hours.forEach(function (elem, idx) {
    let saveData = dailyPlanData[idx] || "";

    Wholehours += `<div class="daily-planner-timer">
                <p>${elem}</p>
                <input id = ${idx} type="text" placeholder="...">
               </div>`;
  });

  let dailyPlanner = document.querySelector(".daily-planner");

  dailyPlanner.innerHTML = Wholehours;

  let dailyPlannerInput = document.querySelectorAll(".daily-planner input");

  dailyPlannerInput.forEach(function (elem) {
    dailyPlanData[elem.id] = elem.value;

    localStorage.setItem("dailyPlanData", JSON.stringify(dailyPlanData));
  });
}

dailyPlanner();

function motivationalQuote() {
  let motivationQuoteContent = document.querySelector(".wrapper");

  async function fetchQuote() {
    let response = await fetch("https://thequoteshub.com/api/random-quote");
    let data = await response.json();

    motivationQuoteContent.innerHTML = `<p class="quote-text">
            “${data.text}”
          </p>
          <div class="quote-divider"></div>
             <p class="quote-author">—${data.author}</p>`;
  }

  fetchQuote();
}

motivationalQuote();

function pomodoroTimer() {
  let timer = document.querySelector(".timer");
  let startBtn = document.querySelector(".start");
  let totalSecond = 25 * 60;
  let timerInterval = null;
  let flag = 0;

  function updateTime() {
    let minutes = Math.floor(totalSecond / 60);
    let seconds = totalSecond % 60;

    timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  }

function start(){
    startBtn.addEventListener("click", function () {
    if (flag == 0) {
      timerInterval = setInterval(() => {
        totalSecond--;
        updateTime();
        startBtn.innerHTML = "Stop";
      }, 1000);
      flag = 1;
    } else {
      clearInterval(timerInterval);
      flag = 0;
      startBtn.innerHTML = "Start";
    }
  });
}

  let line = document.querySelector(" .line1");
  let line2 = document.querySelector(" .line2");
  let line3 = document.querySelector(" .line3");
  let text1 = document.querySelector(".h1 ");
  let text2 = document.querySelector(".h2 ");
  let text3 = document.querySelector(".h3 ");
  let h1 = document.querySelector(".h1");

 //click animation event------

[text1, text2, text3].forEach((txt, idx) => {
  if (!txt) return;
  console.log(idx);
  
  txt.addEventListener("click", function (e) {
    // Always animate, even if <p> is clicked
    text1.style.opacity = 0.5;
    text2.style.opacity = 0.5;
    text3.style.opacity = 0.5;
    txt.style.opacity = 1;
    
    

    [line, line2, line3].forEach(l => gsap.set(l, { scale: 0 }));
    let linesArr = [line, line2, line3];
    gsap.fromTo(
      linesArr[idx],
      { scale: 0 },
      { scale: 1, duration: 1, ease: "ease-in" }
    );
  });
});

//end of click animation event------

// pomodoro function
function pomodoro(){
  totalSecond = 25 * 60;
  updateTime();

  function resetTimer() {
    totalSecond = 25 * 60;
    clearInterval(timerInterval);
    updateTime();
}

  h1.addEventListener("click", function(){
    startBtn.innerHTML = "Start";

  pomodoro();
  start()
  resetTimer()
  
  
});
  
}

pomodoro()

//........ends here

//short break function

function shortBreak(){

  totalSecond = 5 * 60;
  updateTime();

  function resetTimer() {
    totalSecond = 5 * 60;
    clearInterval(timerInterval);
    updateTime();
  }


 

  text2.addEventListener("click", function(){
  startBtn.innerHTML = "Start";
    flag =0
  shortBreak();
  start()
  resetTimer()
  
  
});
  
}

shortBreak()

//........short break ends here

//long break function
function longBreak(){
  totalSecond = 15 * 60;
  updateTime();

    text3.addEventListener("click", function(){
    startBtn.innerHTML = "Start";
    flag = 0

  longBreak();
  start()
  resetTimer()
  
  
});
}

longBreak()

//........long break ends here



}

pomodoroTimer();


























function Header() {
  let apiKey = "28da727ee0984178b5555552250909";
  let city = "chennai ";

  let header2Temp = document.querySelector(".header2 h2");
  let header2Text = document.querySelector(".header2 h3");
  let header2First = document.querySelector(".header2 .first");
  let header2Second = document.querySelector(".header2 .second");
  let headerThird = document.querySelector(".header2 .third");

  async function weatherApi() {
    let response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
    );

    let data = await response.json();

    console.log(data);

    header2Temp.innerHTML = `${data.current.temp_c}°C`;
    header2Text.innerHTML = `${data.current.condition.text}`;
    header2First.innerHTML = `Heat Index: ${data.current.heatindex_c}`;
    header2Second.innerHTML = `Humidity: ${data.current.humidity}%`;
    headerThird.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
  }

  weatherApi();

  let h1 = document.querySelector(".header1 h1 ");
  let h3 = document.querySelector(".header1 h3 ");

  function dateAndTime() {
    let dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    let monthsFull = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    let date = new Date();
    let day = dayNames[date.getDay()];
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let tarik = date.getDate();
    let month = monthsFull[date.getMonth()];
    let year = date.getFullYear();

    if (hours > 12) {
      h1.innerHTML = `${day}, <span>${
        hours - 12
      }:${minutes}:${seconds} pm</span>`;
    } else {
      h1.innerHTML = `${day}, <span>${hours}:${minutes}:${seconds} am</span>`;
    }

    h3.innerHTML = `${tarik} ${month}, ${year}`;
  }

  setInterval(() => {
    dateAndTime();
  }, 1000);
}

Header();
