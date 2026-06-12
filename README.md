# Salora API Documentation

A modern, interactive API reference for the **Salora Lending API** — built with React. Covers the complete loan lifecycle: customer registration, KYC, loan creation, disbursement, payments, and more.

---

## 📁 Project Structure

```
salora-docs/
├── public/
│   └── index.html              ← HTML shell
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx         ← Left navigation with search
│   │   ├── Sidebar.css
│   │   ├── TopBar.jsx          ← Sticky breadcrumb bar
│   │   ├── TopBar.css
│   │   ├── OverviewPage.jsx    ← Landing / intro page
│   │   ├── OverviewPage.css
│   │   ├── AuthPage.jsx        ← Authentication endpoint
│   │   ├── EndpointPage.jsx    ← Generic endpoint renderer
│   │   ├── EndpointPage.css
│   │   ├── CodeBlock.jsx       ← Reusable code snippet with copy
│   │   ├── CodeBlock.css
│   │   ├── ParamsTable.jsx     ← Parameters table
│   │   └── ParamsTable.css
│   ├── data/
│   │   └── endpoints.js        ← All 37 API endpoints & nav config
│   ├── App.jsx                 ← Root component / router
│   ├── App.css                 ← Global styles & CSS variables
│   └── index.js                ← React entry point
├── package.json
└── README.md
```

---

## 🚀 How to Run

### Prerequisites

- **Node.js** v16 or higher — [download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

Check your versions:
```bash
node --version   # should be v16+
npm --version
```

### Step 1 — Install dependencies

```bash
cd salora-docs
npm install
```

This installs React, React DOM, and react-scripts (~200 MB, takes 1–2 min on first run).

### Step 2 — Start the development server

```bash
npm start
```

The app opens automatically at **[http://localhost:3000](http://localhost:3000)**

> Hot reload is enabled — any changes you make to source files are reflected instantly in the browser.

### Step 3 — Build for production (optional)

```bash
npm run build
```

Creates an optimized production build in the `build/` folder. You can serve it with:

```bash
npx serve -s build
```

---

## 🌐 Deploy Online

### Vercel (recommended — fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts — your docs will be live in ~30 seconds.

### Netlify

```bash
npm run build
# Then drag-drop the `build/` folder to netlify.com
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://<username>.github.io/<repo>",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

---

## ✏️ How to Add or Edit an Endpoint

All API data lives in one file: **`src/data/endpoints.js`**

### Add a new endpoint

1. Add an entry to the `ENDPOINTS` object:

```js
myNewEndpoint: {
  id: "myNewEndpoint",
  name: "My New Endpoint",
  method: "POST",            // GET | POST | PUT | DELETE
  path: "/api/my/endpoint",
  auth: true,
  description: "What this endpoint does.",
  queryParams: [
    { name: "applicationId", required: true, desc: "Loan application ID" }
  ],
  bodyParams: [
    { name: "fieldName", type: "string", required: true, desc: "Description" }
  ],
  bodyExample: `{
  "fieldName": "value"
}`,
  responseExample: `{
  "success": true,
  "message": "Done"
}`,
},
```

2. Add the ID to a section in `NAV_SECTIONS`:

```js
{ label: "My Section", items: ["myNewEndpoint"] }
```

That's it — the sidebar and page render automatically.

### Update the Base URL

In `src/components/OverviewPage.jsx`, find:
```jsx
<span className="base-url-value">{"{{baseUrl}}"}</span>
```
Replace with your actual server URL.

---

## 📖 What's Covered

| Category | Endpoints |
|---|---|
| Authentication | Login / Token generation |
| Customer Onboarding | Register, Address, Bank Account, Professional, Nominee, Reference, Bureau, Consent |
| KYC & Verification | DigiLocker, PAN Update, DOB Update, Full PAN, Aadhaar JSON |
| Loan Management | Create Loan, Status Tracker, Approve Details, Master Data, Calculate EMI, EMI Schedule |
| Documents & Reports | Document Upload, CIBIL JSON, CIBIL PDF, eSign, Agreement Details |
| Account Aggregator | OneMoney Consent URL, OneMoney JSON, OneMoney Excel |
| Payments | UPI Mandate, Mandate Status, Create Order, Recurring Payment, Payment Link, Delete Token |
| Webhooks | Get All Webhooks |

---

## 🛠 Tech Stack

| Tech | Version | Role |
|---|---|---|
| React | 18 | UI framework |
| react-scripts (CRA) | 5 | Build tooling |
| CSS Variables | — | Theming / dark mode |
| JetBrains Mono | — | Code font (Google Fonts) |
| Inter | — | UI font (Google Fonts) |

No external component libraries. No Redux. Pure React with CSS modules.

---

*Built for Salora Capital — Lending API Developer Reference*
