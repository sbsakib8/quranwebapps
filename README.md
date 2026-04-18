# Quran Web Application

A production-ready, beautiful, and fully responsive Quran web application built with **Next.js**, **Tailwind CSS**, and **AlQuran Cloud API**.

## Features 🚀
- **SSG-Powered**: Pre-rendered fast static pages for all 114 Surahs and the home page.
- **Search Capabilities**: Real-time searching of English translations.
- **Full Reading Customization**: Adjust Arabic and English font sizes dynamically, and switch between traditional Arabic fonts (Amiri, Scheherazade New).
- **Bookmarks & Copy Options**: Persisted bookmarks using `localStorage`. Easily copy ayahs to the clipboard.
- **Dark Mode Support**: Beautiful light and dark themes using `next-themes`.
- **Responsive Layout**: Designed precisely to look gorgeous across Mobile, Tablet, and Desktop displays.

## Technology Stack 🛠
- **Next.js** (Pages Router, Static Site Generation)
- **Tailwind CSS V4** (PostCSS, Custom Theming)
- **React Hooks & Context**
- **Lucide Icons**
- External API: [AlQuran Cloud](https://api.alquran.cloud)

## Installation & Setup 💻

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) to view it in your browser.*

3. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

## Folder Structure 📁
- `src/components`: Reusable UI such as `Layout`, `SurahCard`, `AyahCard`, `SidebarSettings`.
- `src/hooks`: Custom logical hooks like `useSettings` and `useBookmarks`.
- `src/pages`: Next.js pages including the static path `/surah/[id]`.
- `src/services`: Contains the abstraction `quranApi.ts` for interacting with AlQuran.

## Acknowledgments 📖
This project utilizes the free APIs generously provided by [AlQuran.cloud](https://alquran.cloud/api). May it serve as a beneficial resource.
