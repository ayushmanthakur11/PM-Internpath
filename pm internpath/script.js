// Word rotator in hero
const words = ["Today", "Now", "With Confidence", "Easily", "Your Way"];
let index = 0;
const dynamicWord = document.getElementById("dynamicWord");

function rotateWord() {
  dynamicWord.style.opacity = 0;
  setTimeout(() => {
    index = (index + 1) % words.length;
    dynamicWord.textContent = words[index];
    dynamicWord.style.opacity = 1;
  }, 300);
}

setInterval(rotateWord, 2500);

// Scroll reveal animations
const elements = document.querySelectorAll("[data-animate]");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.transition = "all 0.8s ease";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Modal logic
const modal = document.getElementById("modal");
const loginBtn = document.getElementById("loginBtn");
const closeModal = document.getElementById("closeModal");

if (loginBtn) loginBtn.onclick = () => modal.style.display = "flex";
if (closeModal) closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
