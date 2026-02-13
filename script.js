const correctPin = "1234";

function checkPin() {
  const pin = document.getElementById("pin").value;
  const error = document.getElementById("error");
  
  if (pin === correctPin) {
    window.location.href = "letter.html";
  } else {
    error.textContent = "Wrong PIN 😅 Try again";
  }
}

function goBack() {
  window.location.href = "index.html";
}

/* Typing effect */
const message =
  "Valentine's Day 💕\n\n is not Just about relationships - " +
  "It's about love is all forms. I'm so grateful for the friendship, laughter, support, and memories we share. " +
  "you guys truly means the world to me ❤️😌. "  + "Ayomide Taiwo Abdulfatai... VēNōM cares for you all";

let i = 0;
const speed = 50;

function typeWriter() {
  const el = document.getElementById("type-text");
  if (!el) return;
  
  if (i < message.length) {
    el.textContent += message.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

typeWriter();