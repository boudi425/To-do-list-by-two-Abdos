# ✅ To-Do List App

A lightweight, fast To-Do List built with plain HTML, CSS, and JavaScript.
No frameworks. No clutter. Just tasks.

---

## 🚀 Getting Started

### What you need
- A backend server running and accessible (see API Routes below)
- A browser (Chrome, Firefox, Safari, Edge — all work)
- A code editor if you want to make changes (we recommend [VS Code](https://code.visualstudio.com/))

### How to run it
1. Clone or download this project to your computer
2. Make sure your backend server is running
3. Open `index.html` in your browser — that's it. No install needed.

> If your backend runs on a different port or URL, open `app.js` and update the `BASE_URL` constant at the top of the file.

---

## 📁 File Guide

| File | What it does |
|---|---|
| `index.html` | The page structure — what you see in the browser |
| `style.css` | All the colors, fonts, spacing, and animations |
| `app.js` | All the logic — talking to the server, updating the page |
| `README.md` | This file |

---

## 🌐 API Routes

The app talks to these backend endpoints:

| What | Method | Route | Data sent |
|---|---|---|---|
| Load all tasks | GET | `/Tasks` | nothing |
| Add a task | POST | `/Create` | `{ Name: "your task" }` |
| Complete a task | PATCH | `/MarkCompleted` | `{ ID: 1 }` |
| Delete a task | DELETE | `/Delete` | `{ ID: 1 }` |

---

## 🧩 How Tasks Work

Every task looks like this behind the scenes:

```json
{
  "ID": 42,
  "Name": "Buy groceries",
  "Completed": false
}
```

- **ID** — a unique number the server assigns to each task
- **Name** — the text of the task
- **Completed** — `true` means done, `false` means still pending

---

## 🛠️ Want to Make Changes?

### Change the server URL
Open `app.js` and find this line near the top:
```js
const BASE_URL = '';
```
Change the empty string to your server address, e.g.:
```js
const BASE_URL = 'http://localhost:3000';
```

### Change colors or fonts
Open `style.css` — all colors are defined as CSS variables at the top:
```css
:root {
  --accent: #4F46E5;
  --danger: #EF4444;
  --bg: #F7F7F5;
  ...
}
```
Edit those values and every element updates automatically.

### Add a new feature
All the logic is in `app.js`. Each action (add, delete, complete) has its own clearly named function. Find the one you want to change and edit it there.

---

## 👥 Contributing

1. Fork or clone the repo
2. Make your changes
3. Test in the browser manually
4. Open a pull request with a short description of what you changed and why

We keep things simple on purpose. If you're adding a feature, ask yourself: *does this make the app easier to use, or just more complex?*

---

## ❓ FAQ

**Do I need Node.js or npm?**
No. This is pure HTML/CSS/JS. Just open the file in a browser.

**Why no React or framework?**
Intentionally. Vanilla code means anyone can read, edit, and understand it — no build step, no dependencies, no version conflicts.

**The tasks aren't saving — what's wrong?**
Your backend server might not be running. Check that it's started and that `BASE_URL` in `app.js` points to the right address.

**Can I use this on my phone?**
Yes — the layout adapts to small screens automatically.

---

## 💬 Non-Developer Explanation (Plain English)

> **What did we just build, and why does it work this way?**
>
> Think of this project like a restaurant. The **frontend** (the HTML/CSS/JS files) is the dining room — it's what you see and interact with. The **backend** is the kitchen — it stores all the real data and does the heavy lifting. They communicate through a "menu" of actions called API routes.
>
> When you type a task and press Add, the browser sends a note to the kitchen saying "make me this task." The kitchen creates it, gives it a number (the ID), and sends it back. The dining room then immediately shows it on screen — no need to reset the whole restaurant.
>
> We used **vanilla tech** (plain HTML, CSS, JavaScript) on purpose. Think of it like building with bricks instead of prefab panels — it's more work up front, but everyone can see exactly how it's built, nothing is hidden inside a black box, and there's nothing to install or update. Anyone who knows basic web skills can open these files and understand the whole project in one sitting.
>
> The README we wrote is the project's "welcome sign" — it tells new visitors what the project is, how to run it, how to make changes, and what to do if something breaks. It's written so that both developers and curious non-developers can follow along.
