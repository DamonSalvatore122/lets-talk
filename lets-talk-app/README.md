


# Let's Talk App 🎙️💬

A **modern real-time communication app** built with **Next.js 15**, **TypeScript**, and **Stream**, featuring secure authentication, sleek design, and powerful video/audio call features.

---

## ✨ Features

⚛️ **Next.js 15 & TypeScript** – Scalable, high-performance frontend with **Server Rendering (SSR)**.
🔑 **Authentication with Clerk** – Secure and modern authentication flows.
🎨 **TailwindCSS & ShadCN** – Sleek, responsive, and accessible UI.
🎥 **Real-time Video & Audio Calls with Stream** – High-quality conferencing with:

* 🖥️ Screen sharing
* ⏺️ Recording
* 👥 Participant management
  📅 **Meeting Scheduling & Instant Calls** – Initiate or schedule meetings with ease.
  ⚡ **Backend with Stream API** – Secure server-side token generation & call management.
  🚀 **Optimized Performance & Deployment** – Best practices for production-ready apps.

---

## 🛠️ Tech Stack

* ⚛️ **Next.js 15** – App Router, Server Actions, and SSR
* 🟦 **TypeScript** – Type safety & scalability
* 🎀 **TailwindCSS + ShadCN** – Modern UI styling and components
* 🔑 **Clerk** – Authentication & user management
* 📡 **Stream API** – Real-time video/audio calls with server-side token generation
* 🗄️ **PostgreSQL (Neon) + Drizzle ORM** – Database (if persistence is enabled)
* 🚀 **Vercel** – Deployment

---

## ⚙️ Backend with Stream API

🔐 The backend runs inside **Next.js server actions** and **API routes**:

* 🔑 **Secure Token Generation** → Uses `STREAM_SECRET_KEY` on the server.
* ❌ **Never exposed to client** → Only `NEXT_PUBLIC_STREAM_API_KEY` is shared.
* ⚡ **SSR with Next.js** → Faster loads, better SEO, secure data fetching.

Example server action:

```ts
'use server'

import { currentUser } from "@clerk/nextjs/server";
import { StreamClient } from "@stream-io/node-sdk";

const streamApiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY!;
const streamSecretKey = process.env.STREAM_SECRET_KEY!;

export const tokenProvider = async () => {
  const user = await currentUser();
  if (!user) throw new Error('User is not authenticated');

  const client = new StreamClient(streamApiKey, streamSecretKey);
  const token = client.generateUserToken({
    user_id: user.id,
    validity_in_seconds: 60 * 60, // 1 hour
  });

  return token as string;
};
```

---

## ⚡ Quick Start

### 1️⃣ Clone the repo

```bash
git clone https://github.com/DamonSalvatore122/lets-talk.git
cd lets-talk-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure environment variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_STREAM_API_KEY=your_stream_api_key
STREAM_SECRET_KEY=your_stream_secret_key

NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

⚠️ Do **not** expose `STREAM_SECRET_KEY` to the client.

### 4️⃣ Run the dev server

```bash
npm run dev
```

Visit 👉 [http://localhost:3000](http://localhost:3000)

---

## 📦 Deployment

* 🌍 **Frontend & SSR** → Deploy on **Vercel**
* 🔐 **Backend (Stream API)** → Runs securely via Next.js server actions with environment variables in Vercel

---

## 🔮 Future Improvements

📱 Mobile-first PWA version
⏺️ Cloud recording & storage
🌍 Multi-language support
🔔 Push notifications


---

## 📜 License

MIT License © 2025 \[Your Name]

---

