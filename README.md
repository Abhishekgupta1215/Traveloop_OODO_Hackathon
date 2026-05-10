# 🌍 Traveloop - Intelligent Travel Planning

Traveloop is a premium, feature-rich travel planning application designed to help users create, manage, and share multi-city itineraries with ease. Built for a high-stakes hackathon, it combines modern aesthetics with powerful functional components to provide a seamless user experience.

![Traveloop Banner](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2070)

## ✨ Features

- **Intelligent Dashboard**: A central hub showing upcoming trips, regional recommendations, and quick actions.
- **Advanced Itinerary Builder**: Interactive day-wise planner for cities, hotels, and activities.
- **Smart Budget Tracking**: Real-time cost breakdown by category (stay, transport, food, etc.) with over-budget alerts.
- **Packing Checklist**: Categorized list with progress tracking to ensure you never forget a thing.
- **Community Hub**: Share your travel experiences and get inspired by others.
- **Detailed Invoices**: Automatically generated expense invoices with billing details and budget insights.
- **Admin Analytics**: A dedicated dashboard for tracking platform usage and user trends.
- **Travel Journal**: Per-trip notes and reminders to keep important details at your fingertips.

## 🎨 Design System

Traveloop features a carefully curated color palette designed to evoke feelings of freshness, adventure, and professionalism:

- **Soft Pink**: `#F9B2D7` (Accents & Highlights)
- **Sky Blue**: `#CFECF3` (Primary Theme)
- **Fresh Green**: `#DAF9DE` (Success & Budget Status)
- **Cream Yellow**: `#F6FFDC` (Secondary Accents)
- **Deep Slate**: `#020617` (Main Background)

## 🛠️ Tech Stack

- **Framework**: [React 18](https://reactjs.org/) with [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Navigation**: [React Router DOM v6](https://reactrouter.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Fonts**: Outfit & Inter (via Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Abhishekgupta1215/Traveloop_OODO_Hackathon.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd Traveloop_OODO_Hackathon
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```text
src/
├── components/     # Reusable UI components (Navbar, etc.)
├── pages/          # All 14 feature screens
├── assets/         # Static assets and images
├── index.css       # Global styles and Tailwind layers
└── App.tsx         # Routing configuration
```

## 📸 Screen Mapping

| Screen # | Page Name | Route |
| :--- | :--- | :--- |
| 1 & 2 | Login / Registration | `/login` , `/signup` |
| 3 | Dashboard / Home | `/` |
| 4 | Create New Trip | `/create-trip` |
| 5 | Itinerary Builder | `/itinerary-builder/:id` |
| 6 | User Trip Listing | `/trips` |
| 7 | User Profile | `/profile` |
| 8 | City & Activity Search | `/search` |
| 9 | Itinerary View & Budget | `/itinerary/:id` |
| 10 | Community Hub | `/community` |
| 11 | Packing Checklist | `/packing/:id` |
| 12 | Admin Panel | `/admin` |
| 13 | Trip Notes / Journal | `/notes/:id` |
| 14 | Expense Invoice / Billing | `/invoice/:id` |

## 📄 License

This project was built for the OODO Hackathon. All rights reserved.

---
Built with ❤️ by [Abhishek Gupta](https://github.com/Abhishekgupta1215)
