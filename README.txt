DREAM MILES — SIMPLIFIED DESTINATION CATALOGUE UPDATE

This revision simplifies the customer website into a clean destination-first layout.

INTERNATIONAL DESTINATIONS
Vietnam, Thailand, Bali, Singapore, Dubai, Malaysia, Maldives, South Korea, Japan, Europe and Albania.

INDIA DESTINATIONS
Kashmir, Manali, Himachal Pradesh, Char Dham Yatra, Do Dham Yatra, Vaishnav Temple Tour (Mathura, Vrindavan, Puri, Champaran and more), plus a custom India holiday enquiry.

CHANGES
- Removed the four detailed Vietnam package/region cards. Vietnam now appears once as a destination card.
- Removed the six detailed India itinerary cards. India destinations now appear as simple destination cards.
- Removed the extra generic holiday-experience cards to reduce clutter.
- Kept destination enquiry links and WhatsApp enquiry form.
- Kept package prices hidden.
- Kept Dream Miles logo, app icons, branding and business contact details.
- Updated service-worker cache version.

UPLOAD
1. Extract this ZIP.
2. Upload all files inside directly to the root of the GitHub repository, replacing the existing files.
3. Commit changes and wait for GitHub Pages deployment to finish.
4. Open https://www.dreammiles.co.in and refresh. If an installed app shows old content, close and reopen it.

Do not change GoDaddy DNS or email records for this update.


Latest repair: added visible Surat and Ahmedabad office cards with Google Maps directions. Destination enquiry links and the main enquiry form now navigate directly to WhatsApp using +91 7778082193, avoiding popup blockers. Customers still review and tap Send in WhatsApp.


WHATSAPP LINK REPAIR (26 DEC 2026)
- Uses WhatsApp's api.whatsapp.com/send endpoint with phone=917778082193.
- Destination cards now have direct WhatsApp URLs in their href attributes as well as JavaScript handling.
- Main enquiry form opens WhatsApp with the customer's submitted details.
- Customers must tap Send inside WhatsApp; the website cannot send messages silently.
- If WhatsApp says the number is not on WhatsApp, verify that +91 7778082193 is registered and active on WhatsApp Business.
- After publishing, refresh the site; if an old installed PWA is cached, close it and reopen or clear its website data.
