# SH Cinematic 07 Portfolio

A cinematic portfolio and booking website for Suraj Hapse, built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Three.js.

The site showcases photography, videography, wedding films, product shoots, car delivery reels, event coverage, and a full booking/contact workflow.

## Features

- Cinematic landing page with animated hero and starfield background
- Portfolio sections for wedding, business, car delivery, birthday, and event shoots
- Reels-style media gallery with landscape and portrait layouts
- Booking/contact forms
- Admin dashboard for managing content and uploads
- Instagram integration support
- Optional MongoDB database with local JSON fallback
- Responsive design for desktop and mobile

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- @react-three/fiber
- @react-three/drei
- React Icons

## Project Structure

```bash
.
├── app/
│   ├── admindash/
│   ├── api/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── main/
│   └── sub/
├── config/
├── constants/
├── data/
│   └── db.json
├── lib/
├── public/
├── .env.example
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── README.md
└── LICENSE
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
copy .env.example .env.local
```

3. Update the values in `.env.local`:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword07
INSTAGRAM_ACCESS_TOKEN=your_instagram_long_lived_token_here
# MONGODB_URI=mongodb://localhost:27017/sh-cinematic
```

4. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Production Build

```bash
npm run build
npm run start
```

## Admin Access

The admin portal is available under the `/admindash` route and uses the credentials from your environment variables.

## Notes

- If MongoDB is not configured, the app falls back to the local JSON database in `data/db.json`.
- Use your own Instagram access token to enable Instagram content fetching.
- The portfolio content is ready for customization with your own projects, reels, and contact details.

## License

This project is licensed under the MIT License.