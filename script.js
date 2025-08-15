// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// WhatsApp Link
const waNumber = "6282124643404";
const waLink = document.getElementById("waLink");
const messageInput = document.querySelector("textarea[name='message']");
const nameInput = document.querySelector("input[name='name']");

waLink.addEventListener("click", () => {
    const name = encodeURIComponent(nameInput.value || "");
    const message = encodeURIComponent(messageInput.value || "");
    waLink.href = `https://wa.me/${waNumber}?text=Halo%20saya%20${name},%20${message}`;
});
