import { useState, useEffect } from "react";
import { getEconomicCalendar, type EconomicEvent } from "../services/calendarService";
import Calendar from "../components/Calendar";

export default function CalendarPage() {
  const [events, setEvents] = useState<EconomicEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date('2026-03-29'));

  useEffect(() => {
    document.title = "MarketDash - Calendar";
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        
        // Extend range to cover the 42 slots in the calendar grid (prev/next month days)
        const gridStart = new Date(firstDay);
        gridStart.setDate(firstDay.getDate() - firstDay.getDay());
        
        const gridEnd = new Date(gridStart);
        gridEnd.setDate(gridStart.getDate() + 41);

        const startDate = gridStart.toISOString().split('T')[0];
        const endDate = gridEnd.toISOString().split('T')[0];

        const data = await getEconomicCalendar(startDate, endDate);
        setEvents(data);
      } catch (err) {
        console.error("Failed to load calendar:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [currentDate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Economic Calendar</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Market-moving global events and indicators</p>
        </div>
        {loading && (
          <div className="flex items-center gap-2 text-brand-500 font-medium">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Updating...</span>
          </div>
        )}
      </div>

      <Calendar 
        events={events} 
        currentDate={currentDate} 
        onMonthChange={setCurrentDate} 
      />
    </div>
  );
}
