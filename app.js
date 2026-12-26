const wa = window.DREAM_MILES_WHATSAPP || "";
const waReady = /^\d{10,15}$/.test(wa);
const nav = document.getElementById("navWhatsApp");
if (waReady) nav.href = `https://wa.me/${wa}`;
else { nav.href = "#enquiry"; nav.textContent = "Send an enquiry"; }
document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-destination]").forEach(link => {
  link.addEventListener("click", () => {
    const destinationField = document.querySelector('[name="destination"]');
    if (destinationField) destinationField.value = link.dataset.destination;
  });
});
document.getElementById("enquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!waReady) {
    alert("Please add your WhatsApp number in config.js before publishing the app.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const msg = [
    "Hello Dream Miles! I would like to plan a trip.",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("mobile")}`,
    `Destination: ${data.get("destination") || "Not decided"}`,
    `Travel date: ${data.get("date") || "Flexible"}`,
    `Travellers: ${data.get("travellers") || "Not specified"}`,
    `Details: ${data.get("notes") || "None"}`
  ].join("\n");
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, "_blank");
});
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
