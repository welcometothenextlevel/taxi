const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.classList.toggle("is-open", !isOpen);
  });
}

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const message = [
      "New Melbourne taxi booking enquiry",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Pickup: ${data.get("pickup")}`,
      `Drop-off: ${data.get("dropoff")}`,
      `Date/time: ${data.get("datetime")}`,
      `Passengers: ${data.get("passengers")}`,
      `Payment: ${data.get("payment")}`,
      `Priority support: ${data.get("priority")}`,
      `Requirements: ${data.get("requirements") || "None provided"}`
    ].join("\n");

    const status = document.querySelector("#form-status");
    const subject = encodeURIComponent("Melbourne taxi booking enquiry");
    const body = encodeURIComponent(message);
    const whatsapp = `https://wa.me/610400000000?text=${body}`;
    const email = `mailto:bookings@affordablemaxitaxi.com.au?subject=${subject}&body=${body}`;

    if (status) {
      status.innerHTML = `Thanks. Your request is ready to send: <a href="${email}">open email</a> or <a href="${whatsapp}" target="_blank" rel="noopener">open WhatsApp</a>.`;
    }
  });
}
