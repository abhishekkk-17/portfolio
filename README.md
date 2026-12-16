# Abhishek Hule – Portfolio

Run locally (needs Node.js 18+): `npm install` then `npm run dev`. Check a production build with `npm run build`.

Edit text, projects, certificates and links only in `src/content.ts`.
- Project screenshots: put images in `public/projects/` and set `image: '/projects/name.jpg'`.
- Certificates: put images in `public/certificates/` and set `image: '/certificates/java.jpg'`.
- Contact form: get a free key at web3forms.com, then set `VITE_WEB3FORMS_KEY` (see `.env.example`, and in Vercel/Netlify settings).
- After you have your domain, change `og:image` in `index.html` to `https://yourdomain.com/og.jpg`.
