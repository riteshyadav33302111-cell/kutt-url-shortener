# ✂️ KUTT — URL Shortener

A simple, fast, and full-stack URL shortener built with **Next.js and MongoDB**.

KUTT converts long, difficult-to-share URLs into short, memorable links that can be used to redirect users to the original destination.

> **Live Demo:** https://kutt-url-shortener-rb36.vercel.app/

---

## ✨ Features

* 🔗 **Shorten long URLs** into compact links
* ✏️ **Custom short slugs** — choose your own short code
* ⚡ **Instant redirects** from short URLs to the original URL
* 💾 **MongoDB storage** for persistent URL mappings
* 🎨 Clean and responsive user interface
* 🚀 Deployed and accessible online
* 🆓 Free to use

---

## 🖥️ Live Demo

Try KUTT here:

**https://kutt-url-shortener-rb36.vercel.app/**

### How it works

```text
Long URL
   │
   ▼
┌───────────────┐
│      KUTT     │
│  URL Shortener│
└───────┬───────┘
        │
        ▼
   MongoDB
        │
        ▼
 Short URL
        │
        ▼
 User opens short URL
        │
        ▼
 Original URL
```

---

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**

### Backend

* **Next.js API Routes**
* Server-side logic for URL creation and redirection

### Database

* **MongoDB**
* MongoDB Node.js Driver

### Deployment

* **Vercel**
* **MongoDB Atlas**

---

## 📌 Example

Suppose you have a long URL:

```text
https://example.com/blog/2026/08/why-long-urls-are-annoying
```

KUTT can convert it into a short link such as:

```text
https://your-domain.com/x7F9
```

When someone visits the short URL, KUTT looks up the corresponding URL in MongoDB and redirects the user to the original destination.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/riteshyadav33302111-cell/kutt-url-shortener.git
```

### 2. Navigate into the project

```bash
cd kutt-url-shortener
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_HOST=http://localhost:3000
```

Replace the MongoDB connection string with your MongoDB Atlas connection URI.

> **Important:** Never commit `.env.local` or expose your MongoDB credentials publicly.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 📂 Project Structure

```text
kutt-url-shortener/
│
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── ...
│   │
│   ├── shorten/
│   │   └── ...
│   │
│   ├── [shorturl]/
│   │   └── ...
│   │
│   ├── about/
│   ├── contact/
│   ├── github/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── component/
│
├── lib/
│   └── mongodb.js
│
├── public/
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## 🔄 Application Flow

### 1. User submits a URL

The user enters a long URL through the KUTT interface.

### 2. Request reaches the backend

The application sends the URL to the API endpoint responsible for generating the short link.

### 3. URL is stored

The original URL and its corresponding short identifier are stored in MongoDB.

### 4. Short URL is generated

KUTT returns a compact URL that can be copied and shared..

### 5. User visits the short URL

When the short URL is opened, the application uses the short identifier to find the corresponding original URL.

### 6. Redirect

The user is redirected to the original destination.

---

## 🎯 What I Learned

This project helped me understand several important concepts involved in building a real full-stack application:

* Connecting a Next.js application to MongoDB
* Designing API routes
* Working with asynchronous database operations
* Creating dynamic routes
* Implementing URL redirection
* Handling user input
* Working with environment variables
* Structuring a Next.js application
* Deploying a production application with Vercel

---

## 🔮 Future Improvements

Some features that could be added in future versions:

* [ ] User authentication
* [ ] Dashboard for managing shortened URLs
* [ ] Click/visit analytics
* [ ] QR code generation
* [ ] Link expiration
* [ ] Password-protected links
* [ ] Custom domains
* [ ] Rate limiting
* [ ] Improved URL validation

---

## 🌐 Links

**Live Application:**
https://kutt-url-shortener-rb36.vercel.app/

**GitHub Repository:**
https://github.com/riteshyadav33302111-cell/kutt-url-shortener

---

## 👨‍💻 Author

**Ritesh Yadav**

B.Tech CSE Student | Full-Stack Developer

GitHub:
https://github.com/riteshyadav33302111-cell

---

## 📄 License

This project is open-source and available for learning and personal use.
