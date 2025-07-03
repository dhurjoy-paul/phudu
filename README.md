# 🏥 Phudu — Doctor Appointment Booking Platform

**Live Site:** [Click Here to Visit](https://dpn-ph-assign-08.surge.sh)

Phudu is a responsive and user-friendly web application built with React that enables users to explore qualified doctors, view their profiles, and book appointments online. It is designed with a clean UI, dynamic routing, data persistence, and interactive features such as real-time booking management and visual charts.

---

## 🚀 Features

### 🔹 Core Pages & Functionality

- **Homepage:**
  - Doctor showcase in grid layout
  - Success metrics with animated counters
- **Doctor Details Page:**
  - Full profile, availability, and booking option
- **Bookings Page:**
  - View, manage, and cancel booked appointments
- **404 Error Page:**
  - Friendly UI with navigation options

### 🔹 Dynamic & Interactive Features

- **Appointment Booking Logic:**
  - One-time booking restriction with success/error toasts
- **Data Persistence:**
  - Bookings persist after reload using local storage
- **Cancel Appointment:**
  - Removes booking & updates UI in real time
- **Chart Visualization:**
  - Uses `Recharts` to display consultation fee distribution
- **Loading States:**
  - Full-page loader for route transitions & data fetch
- **Invalid Dynamic Route Handling:**
  - Displays error message for invalid doctor IDs

---

## 🎨 UI Highlights

- ✨ Clean, Figma-inspired responsive layout
- ✅ Consistent Navbar on all pages
- ❌ Footer hidden on error pages only
- 🔄 Animations using `react-countup`
- 📊 Fee stats using `Recharts`
- 🔎 Dynamic navigation with `react-router-dom`
- 💬 Clear user feedback via toast notifications

---

## 🛠️ Built With

- [📎](https://react.dev/) **React 19**
- [📎](https://vitejs.dev/) **Vite 6**
- [📎](https://tailwindcss.com/) **TailwindCSS 4**
- [📎](https://daisyui.com/) **DaisyUI 5**
- [📎](https://www.npmjs.com/package/react-icons) **React Icons**
- [📎](https://www.npmjs.com/package/react-toastify) **React Toastify**
- [📎](https://www.npmjs.com/package/react-spinners) **React Spinners**
- [📎](https://www.npmjs.com/package/react-countup) **React CountUp**
- [📎](https://www.npmjs.com/package/recharts) **Recharts 3**
- [📎](https://www.framer.com/motion/) **Framer Motion**
- [📎](https://lucide.dev/) **Lucide React Icons**

---

## 📁 Project Structure

```
Phudu/
├── index.html                            # Base HTML file
├── package.json                          # Project dependencies and scripts
├── package-lock.json                     # Auto-generated dependency lock file
├── README.md                             # Project documentation
│
├── public/                               # Publicly accessible assets
│   ├── blogs.json                        # Blog data
│   ├── doctors.json                      # Doctor profiles data
│   ├── CNAME                             # Custom domain for deployment
│   ├── _redirects                        # Netlify redirect rules
│   └── logo.png                          # App logo
│
├── src/                                  # Application source code
│   ├── main.jsx                          # React app entry point
│   ├── index.css                         # Tailwind and global styles
│   ├── assets/                           # Images and other static resources
│   ├── components/                       # Shared UI components
│   │   └── ui/                           # Reusable UI elements
│   │
│   ├── layouts/                          # Layout wrappers (e.g., MainLayout)
│   ├── pages/                            # Route-level pages
│   ├── routes/                           # React Router configuration
│   └── utils/                            # Utility/helper functions
```

## 🤝 Acknowledgements

- Inspired by [Figma design provided]
- Developed as part of assignment project

---

#### 🖋️ Coded by [Dhurjoy Paul](https://www.facebook.com/dhurjoy.dev).
