# Jokes Vault 🎭

A sleek and engaging React application that fetches and displays a curated list of random jokes. Built using the Random Jokes API, the UI is styled with Tailwind CSS (v4) to replicate the polished, premium aesthetic of modern libraries like shadcn/ui.

## 🚀 Features

- **Randomized Joke Fetching**: Fetches randomized pages of jokes from the API and shuffles them for a truly random experience on every refresh.
- **Premium UI Design**: Utilizes custom CSS properties and Tailwind CSS to create clean cards with subtle borders, gradients, and hover micro-animations.
- **Loading & Error States**: Includes elegant skeleton loaders (`animate-pulse`) while fetching data and graceful error handling if the API request fails.
- **Responsive Layout**: fully responsive grid system that looks great on mobile, tablet, and desktop devices.
- **Categorization Tags**: Displays category tags (e.g., explicit) neatly on each joke card if provided by the API.

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (v4)
- **Icons**: Lucide React
- **API**: FreeAPI (Random Jokes Endpoint)

## 📦 Installation & Setup

1. **Navigate to the project directory** (if you aren't already in it):
   ```bash
   cd "react assignment 04"
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

## 🔗 API Reference

This application uses the [FreeAPI Random Jokes Endpoint](https://api.freeapi.app/api/v1/public/randomjokes).
- Method: `GET`
- Parameters used: `limit=10`, `page={random}`
