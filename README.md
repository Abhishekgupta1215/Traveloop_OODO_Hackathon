# 🌍 Traveloop - Personalized Travel Planning

Traveloop is a high-fidelity, premium travel planning application designed to streamline the journey from discovery to departure. Built with a stunning **Glassmorphism UI**, it provides a seamless experience for managing itineraries, budgets, packing lists, and community discovery.

![Traveloop UI](https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop)

## ✨ Key Features

- **🚀 Smart Dashboard:** Personalized trip overviews with active and planned journeys.
- **🗺️ Interactive Itinerary Builder:** Multi-city planning with day-by-day activity management.
- **🔐 Secure Authentication:** Full integration with Supabase Auth for safe user profiles.
- **💰 Expense & Billing:** Detailed invoice generation with budget health tracking.
- **🎒 Packing Checklist:** Interactive progress tracking for essential travel gear.
- **📰 Community Feed:** Discover and share travel itineraries with other explorers.
- **📓 Trip Journal:** Capture memories and check-in details with high-priority notes.
- **📊 Admin Analytics:** High-level dashboard for platform usage and trip metrics.

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, TypeScript
- **Styling:** Tailwind CSS (Custom Design System)
- **Backend:** Supabase (Auth & PostgreSQL)
- **Icons:** Lucide React
- **Navigation:** React Router Dom v6

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Supabase account

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/Abhishekgupta1215/Traveloop_OODO_Hackathon.git
   cd Traveloop_OODO_Hackathon
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the application:**
   ```bash
   npm run dev
   ```

## 🗄️ Backend Setup (Supabase)

To enable data persistence, run the following SQL script in your Supabase SQL Editor:

```sql
-- Create Trips table
CREATE TABLE trips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  destination TEXT,
  start_date DATE,
  end_date DATE,
  budget DECIMAL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- (Refer to implementation_plan.md for full schema)
```

## 🎨 Design System
Traveloop uses a custom-curated pastel palette combined with a dark-mode glassmorphic aesthetic:
- **Travel Pink:** `#F9B2D7`
- **Travel Blue:** `#CFECF3`
- **Travel Green:** `#DAF9DE`
- **Travel Yellow:** `#F6FFDC`

## 📄 License
This project was built for the OODO Hackathon. All rights reserved.
