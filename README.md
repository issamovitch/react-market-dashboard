# MarketDash

MarketDash is a modern React-based market dashboard providing real-time asset data, sentiment scores, and financial insights. It helps traders and investors track crypto, forex, and stock markets with advanced search and watchlist features.

## 🚀 Features

- **Real-time Market Data**: Track Bitcoin, Ethereum, major Forex pairs (EUR/USD, GBP/USD), and top stocks (AAPL, TSLA, NVDA).
- **Sentiment Analysis**: Dynamic sentiment scores and bullish/bearish indicators for various assets.
- **Economic Calendar**: Stay updated with global economic events (inflation, interest rates, GDP) for 2026.
- **Market News**: Searchable news feed powered by NewsAPI to keep you informed on market movements.
- **Watchlist**: Save your favorite assets to a personalized watchlist for quick access.
- **Interactive Charts**: Visualize price trends and market performance.
- **Dark/Light Mode**: Optimized UI for both day and night trading.

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router 7
- **Icons & UI**: Lucide React (or custom SVG icons)
- **API Integrations**: NewsAPI, Alpha Vantage, CoinGecko, and more.

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd MarketDash
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory based on `.env.example`.
   - Add your API keys for NewsAPI and Alpha Vantage:
     ```env
     VITE_NEWS_API_KEY=your_news_api_key_here
     VITE_ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key_here
     ```

### Development

Start the development server:
```bash
npm run dev
```

### Build

To create a production-ready build:
```bash
npm run build
```

## 📜 Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the application for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the production build locally.

## 📄 License

This project is licensed under the MIT License.
