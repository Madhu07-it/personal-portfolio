const text = [
  "Web Developer 💻",
  "Cloud Enthusiast ☁️",
  "AI Learner 🤖",
  "Problem Solver 🧠"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function typeEffect() {
  current = text[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.getElementById("typing").textContent =
    current.substring(0, j);

  if (!isDeleting && j === current.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(typeEffect, 100);
}

typeEffect();