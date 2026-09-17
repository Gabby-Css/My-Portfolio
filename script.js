// ============================================
// 1) Mobile nav toggle
// The hamburger button (the ☰ icon) only shows up
// on small screens (see the @media rule in style.css).
// Clicking it just adds/removes an "open" class,
// and the CSS decides what "open" looks like.
// ============================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close the mobile menu after clicking a link
// (otherwise it stays open and covers the page)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ============================================
// 2) Contact form
// There's no backend/server here, so we can't
// actually send an email yet. For now we just
// stop the page from reloading and show a message
// so it's clear the form "works" at the UI level.
// Later you could connect this to a service like
// Formspree, EmailJS, or your own backend.
// ============================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the default page reload

  const name = document.getElementById("name").value.trim();

  alert(`Thanks for reaching out, ${name || "friend"}! (This form is a UI demo - connect it to a real service to actually send messages.)`);

  contactForm.reset();
});
