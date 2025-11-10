# 🧭 E-Commerce Admin Dashboard (React + TypeScript)

This project is a **React + TypeScript frontend** for managing the e-commerce admin backend.  
It connects to the [`ecom-admin-springboot`](https://www.github.com/lshovgaryan/ecom-admin-springboot) API and is part of my **personal portfolio**.

---

## 🧠 Tech Stack

- **React 18 + TypeScript**
- **Vite**
- **React Router v6**
- **Axios** for API calls
- **React Query** for data fetching
- **Tailwind CSS** for UI
- **JWT Authentication** (Bearer tokens)

---

## ✨ Features

- 🔐 Login via backend JWT
- 🧑‍💼 Role-based routing (Admin only)
- 🗂️ Manage products, categories, and orders
- 🧭 Protected routes using React Router
- 💾 Persistent login via `localStorage`
- ⚡ Fast dev server (Vite)

---

## 📂 Folder Structure

```
admin-ui-react/
 ├── src/
 │   ├── api/             # Axios setup
 │   ├── auth/            # AuthProvider & RequireAuth
 │   ├── components/      # Reusable UI components
 │   ├── pages/           # Login, Dashboard, etc.
 │   ├── routes/          # Route configuration
 │   ├── main.tsx         # App root
 │   └── index.css        # Tailwind styles
 ├── package.json
 └── README.md
```

---

## 🧰 Setup & Run

### 1️⃣ Install dependencies

```bash
pnpm install
# or
npm install
```

### 2️⃣ Set environment

Create `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

### 3️⃣ Start dev server

```bash
pnpm dev
```

Frontend runs at `http://localhost:5173`

---

## 🔗 Backend Connection

Make sure the backend (`ecom-admin-springboot`) is running locally on port `8080`.  
Login and API calls will use the JWT issued by the backend.

---

## 👤 Author

**Levon Shovgaryan**  
Full-stack engineer | Building portfolio projects with Java Spring Boot and React.

---

## 📜 License

This project is open-sourced for demonstration and portfolio purposes.
