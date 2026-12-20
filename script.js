// ===== MOBILE NAV =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ===== CONTACT FORM → WHATSAPP =====
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const waFloat = document.getElementById("waFloat");

// Number is read from the floating button's wa.me link — change it there only
const waNumber = (waFloat.href.match(/wa\.me\/(\d+)/) || [])[1] || "";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    note.textContent = "Please fill in your name, a valid email, and a message.";
    note.classList.add("error");
    return;
  }

  const data = new FormData(form);
  const lines = [
    "Hello Smartex Kenya Systems! I'd like to know more about your services.",
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
  ];
  if (data.get("org")) lines.push(`Organisation: ${data.get("org")}`);
  lines.push(`Interested in: ${data.get("interest")}`, "", String(data.get("message")));

  const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");

  // Also email it to the inbox via Formspree
  // (endpoint is read from the form's action attribute — replace REPLACE_WITH_FORM_ID there)
  const endpoint = form.action;
  if (endpoint.includes("formspree.io/f/") && !endpoint.includes("REPLACE_WITH")) {
    fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
    }).catch(() => {});
  }

  note.classList.remove("error");
  note.textContent = "Message sent! We've also opened WhatsApp — press send there to reach us right away.";
  form.reset();
});

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
