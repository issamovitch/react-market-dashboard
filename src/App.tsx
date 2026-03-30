import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import MarketsPage from "./pages/MarketsPage.tsx";
import AnalysisPage from "./pages/AnalysisPage.tsx";
import WatchlistPage from "./pages/WatchlistPage.tsx";
import NewsPage from "./pages/NewsPage.tsx";
import CalendarPage from "./pages/CalendarPage.tsx";


export default function App() {
  return (
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/markets" element={<MarketsPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
        </Route>
      </Routes>
  );
}