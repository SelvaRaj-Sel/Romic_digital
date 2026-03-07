# Romic Digital Agency Portfolio

Welcome to the **Romic Digital** repository! This is a modern, responsive, and dynamic agency landing page built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX:** Clean and premium aesthetics with carefully crafted typography and layouts.
- **Smooth Scrolling Navigation:** Fully functional single-page smooth scrolling to corresponding sections (Services, Portfolio, Contact).
- **Dark/Light Mode:** Integrated context-based theme toggling for an enhanced user experience.
- **Dynamic Animations:** Engaging micro-interactions and animations utilizing standard CSS and Framer Motion.
- **Responsive Design:** Mobile-first approach ensuring the website looks stunning on all devices.

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Animations:** Custom CSS Animations & [Framer Motion](https://www.framer.com/motion/)

## 📂 Project Structure

```text
src/
├── assets/             # Images and local assets
├── components/         # Reusable UI components
│   ├── Nav.jsx         # Sticky Navigation Bar
│   ├── Hero.jsx        # Landing Hero Section
│   ├── Service.jsx     # Services & Offerings
│   ├── Portfolio.jsx   # Curated Project Showcase
│   └── Contact.jsx     # Contact Form & Details
├── context/
│   └── Default_context.jsx # Global State Management (Dark Theme, Scroll state)
├── App.jsx             # Main Application Layout
└── main.jsx            # Application Entry Point
```

## 💻 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/romic-digital.git
   cd romic-digital
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the app:**
   Open your browser and navigate to `http://localhost:5173`

### Build for Production

To build the application for production, run:

```bash
npm run build
```

This will generate an optimized build in the `dist` folder, ready for deployment.

## 🎨 Design & Customization

- **Fonts:** Uses `Outfit` and `Cormorant Garamond` from Google Fonts.
- **Colors:** The primary accent color used across the application is brand gold (`#D4852A`).
