
SariSariMall - Full Starter (Next.js + Tailwind + Firebase Auth & Firestore)
Generated: 2025-09-01T11:57:29.622703Z

This project is a development starter wired to Firebase Authentication and Firestore.
It includes example pages for sign-up/sign-in, seller product CRUD, ads, and a basic checkout flow.

IMPORTANT:
- Replace `firebase.config.example.js` with your real Firebase config (rename to firebase.config.js).
- Configure Firestore rules and Firebase Authentication in the Firebase Console for production.
- This is a starter template. Do NOT use in production without security rules, validation, and server-side checks.

Quick start:
1. npm install
2. Create a Firebase project:
   - Enable Authentication (Email/Password)
   - Enable Firestore (native mode)
   - Enable Storage (for images)
3. Copy firebase.config.example.js -> firebase.config.js and paste your Firebase config
4. npm run dev
5. Open http://localhost:3000

Deploy to Vercel:
- Push to GitHub and import project into Vercel
- Set NEXT_PUBLIC_FIREBASE_CONFIG as environment variable (stringified JSON) or include firebase.config.js (not recommended for public repos)
