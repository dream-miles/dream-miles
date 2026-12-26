const wa = String(window.DREAM_MILES_WHATSAPP || "").replace(/\D/g, "");
const waReady = /^\d{10,15}$/.test(wa);
const waUrl = (message) => `https://api.whatsapp.com/send?phone=${wa}&text=${encodeURIComponent(message)}`;
const nav = document.getElementById("navWhatsApp");
if (nav) {
  nav.href = waReady ? waUrl("Hello Dream Miles! I would like help planning a trip.") : "#enquiry";
  nav.target = "_self"; nav.rel = "noopener";
  if (!waReady) nav.textContent = "Send an enquiry";
}
document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-destination]").forEach(link => {
  link.addEventListener("click", (event) => {
    const destination = link.dataset.destination || "";
    const field = document.querySelector('[name="destination"]');
    if (field) field.value = destination;
    if (waReady) {
      event.preventDefault();
      window.location.href = waUrl(`Hello Dream Miles! I am interested in a holiday to ${destination}. Please share details and a quotation.`);
    }
  });
});
document.getElementById("enquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!waReady) { alert("WhatsApp contact number is not configured. Please call +91 7778082193."); return; }
  const data = new FormData(event.currentTarget);
  const msg = [
    "Hello Dream Miles! I would like to plan a trip.",
    `Name: ${data.get("name") || "Not provided"}`,
    `Mobile: ${data.get("mobile") || "Not provided"}`,
    `Destination: ${data.get("destination") || "Not decided"}`,
    `Travel date: ${data.get("date") || "Flexible"}`,
    `Travellers: ${data.get("travellers") || "Not specified"}`,
    `Details: ${data.get("notes") || "None"}`
  ].join("\n");
  // Same-tab navigation avoids mobile popup blockers; WhatsApp opens for the customer to review and send.
  window.location.href = waUrl(msg);
});
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
