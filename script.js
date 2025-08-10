//page 1
function HeroHours() {
  const currentDate = new Date();

  const works = [
    { id: "website", startDate: new Date("2019-08-08T00:00:00") },
    { id: "games", startDate: new Date("2020-02-01T00:00:00") },
    { id: "money", startDate: new Date("2023-03-01T00:00:00") },
    { id: "learning", startDate: new Date("2008-01-14T00:00:00") },
  ];

  works.forEach((work) => {
    const timDiff = currentDate - work.startDate;
    const hrs = Math.floor(timDiff / (1000 * 60 * 60));

    const hrel = document.getElementById(work.id);
    if (hrel) {
      hrel.textContent = hrs.toLocaleString();
    }
  });
}

function toggleTheme() {
  const bdy = document.body;
  const btn = document.querySelector(".fixed-button");

  if (
    bdy.style.backgroundColor === "white" ||
    bdy.style.backgroundColor === "rgb(255, 255, 255)"
  ) {
    bdy.style.backgroundColor = "#111";
    bdy.style.color = "#fff";
    btn.textContent = "make the site white";
    btn.style.backgroundColor = "white";
    btn.style.color = "black";
  } else {
    bdy.style.backgroundColor = "white";
    bdy.style.color = "black";
    btn.textContent = "make the site black";
    btn.style.backgroundColor = "#333";
    btn.style.color = "white";
  }
}

function changeName() {
  const input = document.querySelector(".fixed-input input");
  const name = input.value;
  if (name) {
    const h1 = document.querySelector(".hero h1");
    h1.textContent = `Hello I am ${name}`;
  }
}

function startHours() {
  HeroHours();
  setInterval(HeroHours, 60000);
}

function startThemeButton() {
  const btn = document.querySelector(".fixed-button");
  if (btn) {
    btn.addEventListener("click", toggleTheme);
  }
}

function startNameButton() {
  const input = document.querySelector(".fixed-input input");
  if (input) {
    input.addEventListener("input", changeName);
  }
}

//page 2
function toggleImage() {
  const img = document.querySelector(".about img");

  const srcs = [
    "./me/2.png",
    "./me/1.png",
    "./me/3.png",
    "./me/4.png",
    "./me/5.png",
    "./me/6.png",
  ];

  let currentSrc = img.getAttribute("src");
  let idx = srcs.indexOf(currentSrc);
  if (idx === -1) idx = 0;
  img.src = srcs[(idx + 1) % srcs.length];
}

function toggleClicker() {
  const clicker = document.querySelector(".fixed-click");
  const count = document.querySelector("#clicker");
  count.textContent = parseInt(count.textContent) + 1;
}

function startImageButton() {
  const btn = document.querySelector(".fixed-img");
  if (btn) {
    btn.addEventListener("click", toggleImage);
  }
}

function toggleEgg() {
  const egg = document.querySelector(".egg");
  if (egg.textContent === "🥚") {
    egg.textContent = "🐣";
  } else {
    egg.textContent = "🥚";
  }
}

function startClicker() {
  const clicker = document.querySelector(".fixed-click");
  if (clicker) {
    clicker.addEventListener("click", toggleClicker);
  }
}

function startEgg() {
  const egg = document.querySelector(".egg");
  if (egg) {
    egg.addEventListener("click", toggleEgg);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  startHours();
  startThemeButton();
  startImageButton();
  startNameButton();
  startClicker();
  startEgg();
});
