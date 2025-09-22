# Smart_AI (Polished)

**Project:** Smart_AI — Unified Real-Time Search & Booking + Shopping Aggregator  
**Owner:** Bontha Nikhil

## What it does
Smart_AI lets users search and book travel (trains, buses, flights), aggregate shopping results across platforms, save encrypted UPI for fast checkout, and receive realtime notifications (price drop, out-of-stock, booking confirmation).

## Features
- Unified natural-language search (single 3D search bar)
- Bookings: trains, buses, flights (checkout flow + mock PhonePe)
- Shopping aggregator: shows results from multiple simulated platforms
- Wishlist management
- Real-time notifications via Socket.io
- Secure UPI storage (encrypted using server-side key)
- Avatar upload, profile management

## Tech stack
- Node.js, Express.js
- MongoDB + Mongoose
- EJS templates (server-rendered)
- Socket.io (real-time)
- Multer (file upload)
- bcrypt (password hashing)
- AES encryption for UPI (crypto)

## How to run (local)
1. Ensure Node.js (>=16) and MongoDB are installed & running locally (mongodb://127.0.0.1:27017).
2. Unzip project & open terminal in project root.
3. Copy `.env.example` to `.env` and set values (SESSION_SECRET, ENCRYPTION_KEY, MONGO_URI).
4. Install deps:
```bash
npm install
```
5. Seed DB (if present):
```bash
npm run seed
```
6. Start:
```bash
npm run dev
```
7. Open http://localhost:3000

## Test user
- Email: test@smartai.com
- Password: Test@1234

## Notes
- Payment integration is simulated (mock PhonePe).
- UPI is encrypted before storing — do **not** store real UPI in a demo instance.
- This polished version includes improved UI styles, animations, a notifications dropdown, and better API error handling.

## Your role (suggested wording)
- Designed full-stack architecture, implemented encrypted UPI storage, built real-time notifications with Socket.io, and polished frontend UI/UX for a hackathon-ready demo.

