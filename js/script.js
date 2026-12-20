const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formNote = document.querySelector("#formNote");
    formNote.textContent = "Thank you. The form layout is working, but messages are not yet delivered. Connect an email or form service to receive enquiries.";
    formNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
    contactForm.reset();
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
