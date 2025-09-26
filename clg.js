// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Flashcard flip
const flashcards = document.querySelectorAll(".flashcard");
flashcards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

// Show image in modal
function showImage(imageSrc) {
  const modal = document.getElementById("flashcardModal");
  const modalImg = document.getElementById("modalImage");
  modal.style.display = "block";
  modalImg.src = imageSrc;
}

// Close modal
function closeModal() {
  document.getElementById("flashcardModal").style.display = "none";
}
function showCourseDetails(courseName) {
  const query = encodeURIComponent(courseName + " course details");
  window.open("https://www.google.com/search?q=" + query, "_blank");
}

