# Riki Sorts 1

Personal brand website for **Riki Sorts 1** — a high-energy creator hub with animated hero, trending shorts, digital store, and community chat.

## ✨ Features
- Cyber-inspired UI with motion + neon glow
- Frame-by-frame animated hero background
- Firebase Auth (Email/Password + Anonymous)
- Firestore-powered community chat
- Firestore-driven **Trending Videos** with admin controls
- Admin allowlist for managing videos
- Legal modals (Privacy / Terms / Disclaimer)

## 🧰 Tech Stack
- React (Vite)
- Tailwind CSS
- Firebase v9 (Auth + Firestore)
- lucide-react icons

## 🚀 Getting Started
```bash
npm install
npm run dev
```

## 🔐 Firebase Setup
Create a `.env` file in the project root:
```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Enable **Email/Password** sign-in in Firebase Console:
Authentication → Sign-in method → Email/Password → Enable

## 👑 Admin Video Management
Admin emails are stored in Firestore:
```
artifacts/{appId}/public/data/admins/allowlist
```
Add your email to the `emails` array to unlock Add/Delete/Seed controls in the videos section.

## 📌 Notes
- Videos load from Firestore with a fallback list for reliability.
- Shorts are displayed in a 9:16 format.

---
Built with ❤️ for Riki Sorts 1