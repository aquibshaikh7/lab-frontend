document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return; // Prevent errors if navbar not found

  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});

// ----------------------------------

const captchaQuestion = document.getElementById("captcha-question");
const captchaAnswer = document.getElementById("captcha-answer");
const submitBtn = document.getElementById("submit-btn");

let num1, num2, correctAnswer;

function generateCaptcha() {
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;
  correctAnswer = num1 + num2;
  captchaQuestion.textContent = `${num1} + ${num2} =`;
  captchaAnswer.value = "";
  submitBtn.disabled = true;
  submitBtn.style.backgroundColor = "#e1f0ff"; // Reset style
}

captchaAnswer.addEventListener("input", function () {
  const userAnswer = parseInt(captchaAnswer.value);
  if (userAnswer === correctAnswer) {
    submitBtn.disabled = false;
    submitBtn.style.backgroundColor = "#3d63c1"; // Highlight button
    submitBtn.style.color = "#fff";
  } else {
    submitBtn.disabled = true;
    submitBtn.style.backgroundColor = "#e1f0ff"; // Keep faint
    submitBtn.style.color = "#333";
  }
});

// Generate CAPTCHA on page load
window.onload = generateCaptcha;

// ==============
$(document).ready(function () {
  $(".banner-carousel").owlCarousel({
    items: 1,
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
    smartSpeed: 1000,
    nav: false,
    dots: false,
  });
});

//
