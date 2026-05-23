# 📰 NewsApp - React + Vite

A modern, responsive news application built with React, Vite, and Bootstrap. Get the latest news from around the world with multi-language support and category filtering.

## ✨ Features

- **Latest News**: Real-time news articles powered by [NewsAPI](https://newsapi.org)
- **Multi-Language Support**: Read news in English, Hindi, French, and Spanish
- **Category Filtering**: Browse news by categories - Politics, Education, Technology, Cricket
- **Search Functionality**: Search for news articles by keywords
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful UI**: Clean and modern interface with smooth animations
- **Error Handling**: User-friendly error messages and retry functionality
- **Loading States**: Visual feedback while fetching data

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository** (if applicable)

   ```bash
   cd news
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_NEWS_API_KEY=your_api_key_here
   ```

   Get your API key from [NewsAPI.org](https://newsapi.org)

4. **Run the development server**

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## 🛠️ Tech Stack

- **React 19.2.0**: UI Library
- **Vite 7.2.4**: Build tool & dev server
- **React Router DOM 7.12.0**: Client-side routing
- **Bootstrap 5.3.8**: CSS Framework
- **ESLint 9.39.1**: Code linting

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       - Navigation bar with search & language selector
│   ├── NewsItems.jsx    - Individual news card component
│   └── Footer.jsx       - Application footer
├── pages/
│   └── HomePage.jsx     - Main news display page
├── App.jsx              - Root component with routing
└── main.jsx             - Application entry point

public/
└── css/
    └── style.css        - Custom styles & responsive design

.env                     - Environment variables (API key)
```

## 🔑 Environment Variables

| Variable            | Description                       |
| ------------------- | --------------------------------- |
| `VITE_NEWS_API_KEY` | NewsAPI key for fetching articles |

## 🎨 Features Explained

### Category Navigation

Quick access to popular news categories through the navbar. Click any category to filter articles.

### Language Selector

Change the language of news articles in real-time. Supports:

- English
- Hindi
- French
- Spanish

### Search Functionality

Search for news articles using keywords. Results update instantly.

### Error Handling

- Displays user-friendly error messages
- Retry button for failed requests
- Handles missing API key gracefully

### Responsive Design

- Desktop: Multi-column grid layout
- Tablet: Adjusted column sizes
- Mobile: Single column layout for optimal readability

## ⚠️ Security Note

Never commit your API key to version control. Always use `.env` files and add `.env` to `.gitignore`.

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📞 Support

For issues related to NewsAPI, visit [NewsAPI Documentation](https://newsapi.org/docs)

---

**Happy Reading! 📚**
