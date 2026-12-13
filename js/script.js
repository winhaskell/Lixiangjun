// 1. 首页 3 图轮播
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentIdx = 0;

function setSlide(index) {
  slides[currentIdx].classList.remove("active");
  dots[currentIdx].classList.remove("active");

  currentIdx = (index + slides.length) % slides.length;

  slides[currentIdx].classList.add("active");
  dots[currentIdx].classList.add("active");
}

function moveSlide(step) {
  setSlide(currentIdx + step);
}

setInterval(() => {
  moveSlide(1);
}, 6000);

// 2. 三进两院建筑展厅标签切换
function showHall(hallId, btnElement) {
  document.querySelectorAll(".hall-panel").forEach((panel) => {
    panel.classList.remove("active");
  });
  document.querySelectorAll(".arch-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  document.getElementById(hallId).classList.add("active");
  btnElement.classList.add("active");
}

// 3. 手机端导航折叠
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
