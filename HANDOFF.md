# Kashi Jyot Events: project handoff

Last updated: 23 December 2026

**Status:** version 2 is built after the client rejected version 1. It has a dark night-aarti design with heavy GSAP animation, a working enquiry backend and an admin panel. Policy pages are not started. See README.md to run it.

## 1. Client and business

Aman handles the deals for a Ganga Aarti team from Kashi (Varanasi). His brother is the main performer. The brief came over WhatsApp on 23 December 2026.

**Working assumption, not yet confirmed:** families and event planners book the team for their own event, in their own city.

### What Aman asked for
- Domain: kashijyotevents.com. It did not open when checked, so ownership is unknown.
- Hindi website. Rahul promised Hindi by default with an English option.
- An attractive theme. Rahul promised spiritual animation.
- No packages or prices on the site. Aman discusses them on the call.
- An enquiry form with event date, city, event type and pandit team requirement.
- Basic SEO, Google Search Console and a sitemap.
- Complete source code and admin access.
- WhatsApp notification for each enquiry, and Google Ads conversion tracking. Rahul has put both in a later phase.

Aman called the job urgent and asked when to pay. The written chat shows no answer. A 3 minute voice call followed, and its content is not recorded here.

### Reference sites
- https://www.bhramanam.com/ : built by Rahul, and the quality bar for this project.
- https://gangamahaaartievent.in/ : shared by the client as a friend's site. Its real event photos work. Its faded small text and slow loader do not.

## 2. Homepage design (version 1, rejected)

Version 1 below was rejected at first sight as not what the client expected. Version 2 replaced it on 23 December 2026: a night scene built from the client's reference media, with a diya-lighting intro, WebGL smoke, a flame cursor, the wedding video closing into a temple arch, a scroll-driven aarti lamp that lights tier by tier, a horizontal gallery and a petal burst on enquiry. Palette: night black, fire gold, marigold and the team's rani pink.

### Version 1 notes

React and Vite. Run it with:

```
npm install
npm run dev
```

Private live preview: https://claude.ai/artifact/7TN5P3ZhWMxdAKUP7viC7Q

| File | What it holds |
| --- | --- |
| `src/content.js` | Hindi and English text, phone number, occasions, team sizes |
| `src/images.js` | Every photo |
| `src/Atmosphere.jsx` | Smoke, embers, petals, mandala, bell sound |
| `src/App.jsx` | The page and the enquiry form |
| `src/styles.css` | Colours, type and layout |
| `public/img` | Aman's photos |
| `README.md` | Launch checklist and stock photo links |

### Design decisions
- Real photos only. A first version with cartoon drawings was rejected. Do not go back to illustrations.
- Ivory, deep brown and maroon-pink. Headings use Tiro Devanagari Hindi and Cormorant Garamond, and body text uses Mukta.
- Signature moment: on scroll, smoke turns the night aarti into a wedding stage, with "घाट से, आपके आँगन तक".
- Page order: opening scene, mandala line, occasions, aarti order, lead pandit, gallery, enquiry form, footer.
- Phones get a fixed bar with call and enquiry buttons.
- Plain React, CSS and canvas, with no animation library.

### Testing
- **Tested:** Hindi and English layouts at 1360 px and 390 px wide, occasion links, and the form's preview message.
- **Not tested:** `npm install` and Vite on the Mac, the final web fonts, and speed on a cheap Android phone.
- The form does not send anything yet, and the phone number is a sample.

## 3. Photos

Three source images are Aman's and seven are Unsplash stock. Aman's are screenshots taken from the chat, so originals are needed before launch.

| Place on the page | Source |
| --- | --- |
| Wedding scene, wedding panel, gallery | Aman's wedding video |
| Pandit ji portrait | Aman's photo |
| Katha and festival panel, gallery | Aman's street aarti video |
| Hero, aarti order (4 photos), river, birthday, griha pravesh | Unsplash, links in `README.md` |

- The stock pandits are not Aman's team. Replace them before launch so customers see the people who will come.
- Do not use the album photo with a 500px watermark or the one with another person's username.
- The wedding photo shows a real couple. Aman needs their permission.
- Avoid stock photos of the cremation ghats.

## 4. Admin panel (built in version 2)

Built at /admin with one password login. Enquiries (status, notes, CSV export), website content in Hindi and English, and a photo and video library are done. Scope and price are still not agreed with Aman.

| Section | What Aman can do |
| --- | --- |
| Enquiries | See name, phone, city, date and team size; mark as new, called, booked or closed |
| Photos | Upload, delete, reorder and choose the occasion |
| Videos | Paste a YouTube link |
| Details | Edit phone number, address and social links |
| Occasions and team sizes | Add, edit or hide |
| Policy pages | Edit the text in Hindi and English |

**Locked for Aman:** layout, colours, animations and the hero image.

**Current stack:** Node and Express, with JSON files and local uploads on disk. Move to MongoDB and Cloudinary if the host has no persistent disk. The enquiry form needs this backend anyway. Resize every upload automatically, because photos will come straight from a phone.

## 5. Policy pages (proposed, not started)

Linked in the footer and editable from the admin panel. Aman decides the rules, and a lawyer should check the final wording.

- **Terms and conditions:** advance amount, what is included, team travel and stay, and what the customer arranges, such as stage, power and fire permission.
- **Cancellation and refund:** refund by number of days before the event, date changes, and what happens if the team cancels.
- **Privacy:** why the form collects names and phone numbers, and who sees them.

Rahul's request said "RT", read here as return or refund terms. Confirm that meaning.

## 6. Open questions

### For Rahul
- [ ] Run the project and test the opening scroll on a real phone
- [ ] Check every Hindi line
- [ ] Confirm what was quoted, and whether it includes an admin panel
- [ ] Send Aman a written scope, with the advance payment and phase 2 items

### For Aman
- [ ] Does the team travel to the customer's city, and which cities?
- [ ] Does he own kashijyotevents.com?
- [ ] What does "admin access" mean to him: hosting login or a full panel?
- [ ] Is the man in the portrait his brother, and may his name be used?
- [ ] Is the aarti order right: dhoop, deep, kapoor, pushpanjali?
- [ ] Are teams of 3, 5, 7 and 11 pandits correct?
- [ ] Share 10 to 15 original photos and videos, including griha pravesh and birthday events
- [ ] Share the public phone number and the refund rules

## 7. Build order after approval

1. Backend and working enquiry form
2. Admin panel
3. Policy pages
4. Basic SEO, sitemap and Search Console
5. Phase 2: WhatsApp alerts and Google Ads conversion tracking
