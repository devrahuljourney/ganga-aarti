# Kashi Jyot Events

Hindi-first website with an English switch, plus an admin panel for enquiries, photos, videos and all website text.

## Run locally

    npm install
    npm run dev

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin (development password `kashi-admin`)
- API server: http://localhost:8787 (Vite proxies `/api` and `/uploads` to it)

## Production

    npm run build
    ADMIN_PASSWORD='a-strong-password' PORT=8787 npm start

`npm start` serves the built site, the admin panel and the API from one Node process. Put it behind Nginx or a host such as Render or Railway. Keep `server/data` and `server/uploads` on a persistent disk.

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Admin login. Required in production |
| `SESSION_SECRET` | Signs admin sessions. Generated into `server/data/.secret` if unset |
| `PORT` | Server port, default 8787 |
| `DATA_DIR`, `UPLOAD_DIR` | Where content, enquiries and uploads are stored |
| `MAX_UPLOAD_MB` | Upload size limit, default 200 |

## Structure

    src/
      data/defaults.js        default content in Hindi and English (shared with the server)
      context/SiteProvider    content, language, sound, enquiry occasion
      lib/                    gsap setup, api client, smooth scroll, pointer, bell, petal burst
      hooks/                  smooth scroll, reduced motion, in-view, fine pointer
      site/components/        Smoke (WebGL), FlameCursor, Diya, AartiLamp, Marquee, SplitWords, ...
      site/sections/          Intro, Nav, Hero, Chant, Ritual, Occasions, Lead, Moments, Enquiry, Footer, MobileBar
      admin/                  login, enquiries, content editor (schema driven), media library
    server/
      routes/                 auth, content, media, enquiries
      store.js                JSON file storage with atomic writes
    public/media/             web-ready copies of the client's photos and videos
    public/img/               original WhatsApp files from the client

To add an editable field: add it to `src/data/defaults.js`, use it in a section, and list it in `src/admin/schema.js`.

## Before launch
- [ ] Set `ADMIN_PASSWORD` and the real phone number (admin > Website content > Contact & brand)
- [ ] Replace the two Unsplash photos (housewarming, birthday) with the team's own
- [ ] Get original photos and videos from Aman; the current ones are WhatsApp copies
- [ ] Get the couple's permission for the wedding video
- [ ] Phase 2: WhatsApp alert per enquiry, Google Ads conversion tracking
# ganga-aarti
