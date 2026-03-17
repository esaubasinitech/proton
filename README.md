# Pronto

A full‑stack **Next.js** web application showcasing a premium South African streetwear store with collections, categories, and featured products. The app is deployed on **Vercel** and uses modern UI patterns, Tailwind CSS, and reusable components.

Live demo: [https://pronto-nu.vercel.app/](https://pronto-nu.vercel.app/)

---

## 🚀 Features

* **Next.js App Router** for scalable page structure
* Modular UI components and Radix UI primitives
* Streetwear shop UI with categories and featured product presentation
* Responsive layout and Tailwind CSS styling
* Deployed with zero‑config on Vercel

---

## 📦 Tech Stack

| Technology  | Purpose                                     |                                                                                  |
| ----------- | ------------------------------------------- | -------------------------------------------------------------------------------- |
| Next.js     | React framework for SSR & static generation |                                                                                  |
| pnpm        | Fast package management                     |                                                                                  |
| TailwindCSS | Utility‑first CSS                           |                                                                                  |
| Radix UI    | Accessible UI primitives                    |                                                                                  |
| Vercel      | Cloud deployment platform                   | ([vercel.com](https://vercel.com/docs/frameworks/nextjs?utm_source=chatgpt.com)) |

---

## 🧱 Project Structure

```
├── app/
├── components/
│   ├── ui/
│   └── layout/
├── hooks/
├── lib/
├── public/
│   └── images/
├── styles/
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

* **app/** — Next.js pages + routing
* **components/** — UI and layout components
* **public/** — Static assets (images, icons)
* **lib/** — Shared logic and utilities

---

## 🛠 Development

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

This starts the development server with Hot Module Reloading.

---

## 🏗 Build & Deploy

### Build

```bash
pnpm build
```

### Deploying

This project is integrated with **GitHub → Vercel**. On each push to `main`, Vercel will automatically rebuild and redeploy your site. Ensure your **Install Command** and **Build Command** on Vercel are:

* **Install Command**: `pnpm install`
* **Build Command**: `pnpm build`
* **Output Directory**: *(leave empty — Vercel handles Next.js output)*

Vercel provides first‑class support for Next.js apps with zero‑config deployments. ([vercel.com](https://vercel.com/frameworks/nextjs/?utm_source=chatgpt.com))

---

## 📌 Environment Variables

If you add any API keys, CMS endpoints, or auth secrets, configure them in the Vercel dashboard:

**Settings → Environment Variables**

Add the same keys to your local `.env.local` for local development.

---

## 🧪 Testing

*(Optional – add testing tools later if needed)*

---

## 📄 License

Specify your license here (e.g., MIT).

---

## 🧠 Notes

This project uses modern Next.js conventions and file‑based routing. The UI is composed of reusable components and adheres to responsive design standards. Deployment on Vercel ensures global CDN distribution and instant rollbacks. ([vercel.com](https://vercel.com/docs/frameworks/full-stack/nextjs?utm_source=chatgpt.com))
