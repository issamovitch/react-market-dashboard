import React from 'react';
import type { EconomicEvent } from '../services/calendarService';

interface CalendarProps {
  events: EconomicEvent[];
  currentDate: Date;
  onMonthChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ events, currentDate, onMonthChange }) => {
  const [selectedEvent, setSelectedEvent] = React.useState<EconomicEvent | null>(null);
  const minDate = new Date('2026-03-01'); // Prevent navigating before March 2026

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysCount = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);

  const prevMonthDaysCount = daysInMonth(year, month - 1);
  
  const days = [];

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      day: prevMonthDaysCount - i,
      month: month - 1,
      year: year,
      isCurrentMonth: false,
    });
  }

  // Current month days
  for (let i = 1; i <= daysCount; i++) {
    days.push({
      day: i,
      month: month,
      year: year,
      isCurrentMonth: true,
    });
  }

  // Next month days
  const remainingSlots = 42 - days.length; // 6 rows of 7 days
  for (let i = 1; i <= remainingSlots; i++) {
    days.push({
      day: i,
      month: month + 1,
      year: year,
      isCurrentMonth: false,
    });
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getEventsForDay = (day: number, m: number, y: number) => {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const getImpactColors = (impact: string) => {
    switch (impact) {
      case 'High': 
        return {
          bg: 'bg-error-50 dark:bg-error-500/10',
          border: 'border-error-500',
          text: 'text-error-600 dark:text-error-400',
          dot: 'bg-error-500'
        };
      case 'Medium': 
        return {
          bg: 'bg-warning-50 dark:bg-warning-500/10',
          border: 'border-warning-500',
          text: 'text-warning-600 dark:text-warning-400',
          dot: 'bg-warning-500'
        };
      default: 
        return {
          bg: 'bg-brand-50 dark:bg-brand-500/10',
          border: 'border-brand-500',
          text: 'text-brand-600 dark:text-brand-400',
          dot: 'bg-brand-500'
        };
    }
  };

  return (
    <div className="w-full max-w-full rounded-sm border border-gray-200 bg-white shadow-default dark:border-gray-800 dark:bg-gray-dark">
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-6 xl:p-7.5">
          <h2 className="text-xl font-bold text-black dark:text-white">
            {monthNames[month]} {year}
          </h2>
          <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  const newDate = new Date(year, month - 1, 1);
                  if (newDate >= minDate) onMonthChange(newDate);
                }}
                disabled={new Date(year, month - 1, 1) < minDate}
                className={`flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 dark:border-gray-800 ${new Date(year, month - 1, 1) < minDate ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-50 dark:hover:bg-white/5'}`}
              >
                  <svg className="fill-current" width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.25 16.5C13.125 16.5 13 16.4375 12.9062 16.3438L7.15625 10.3438C6.9375 10.1562 6.9375 9.8125 7.15625 9.625L12.9062 3.625C13.0938 3.4375 13.4062 3.4375 13.5938 3.625C13.7812 3.8125 13.7812 4.125 13.5938 4.3125L8.3125 9.96875L13.5938 15.6562C13.7812 15.8438 13.7812 16.1562 13.5938 16.3438C13.5 16.4375 13.375 16.5 13.25 16.5Z" fill="" />
                  </svg>
              </button>
              <button 
                onClick={() => onMonthChange(new Date(year, month + 1, 1))}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/5"
              >
                  <svg className="fill-current" width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.75 16.5C6.625 16.5 6.5 16.4375 6.40625 16.3438C6.21875 16.1562 6.21875 15.8438 6.40625 15.6562L11.6875 9.96875L6.40625 4.3125C6.21875 4.125 6.21875 3.8125 6.40625 3.625C6.59375 3.4375 6.90625 3.4375 7.09375 3.625L12.8438 9.625C13.0625 9.8125 13.0625 10.1562 12.8438 10.3438L7.09375 16.3438C7 16.4375 6.875 16.5 6.75 16.5Z" fill="" />
                  </svg>
              </button>
          </div>
      </div>

      <table className="w-full">
        <thead>
          <tr className="grid grid-cols-7 bg-brand-500 text-white">
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Sunday </span>
              <span className="block lg:hidden"> Sun </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Monday </span>
              <span className="block lg:hidden"> Mon </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Tuesday </span>
              <span className="block lg:hidden"> Tue </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Wednesday </span>
              <span className="block lg:hidden"> Wed </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Thursday </span>
              <span className="block lg:hidden"> Thu </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Friday </span>
              <span className="block lg:hidden"> Fri </span>
            </th>
            <th className="flex h-15 items-center justify-center p-1 text-xs font-semibold sm:text-base xl:p-5">
              <span className="hidden lg:block"> Saturday </span>
              <span className="block lg:hidden"> Sat </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="grid grid-cols-7">
            {days.map((dateObj, index) => {
              const dayEvents = getEventsForDay(dateObj.day, dateObj.month, dateObj.year);
              return (
                <td key={index} className={`ease relative h-20 cursor-pointer border border-gray-100 p-2 transition duration-500 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/2 md:h-25 lg:h-32 xl:h-40 ${!dateObj.isCurrentMonth ? 'bg-gray-50/50 dark:bg-white/2' : ''}`}>
                  <span className={`font-medium ${dateObj.isCurrentMonth ? 'text-black dark:text-white' : 'text-gray-400'}`}>
                    {dateObj.day}
                  </span>
                  <div className="group h-16 w-full overflow-hidden md:h-20 lg:h-24 xl:h-32">
                    <div className="flex flex-col gap-1 overflow-y-auto h-full pr-1 scrollbar-hide">
                      {dayEvents.map((event, eventIdx) => {
                        const colors = getImpactColors(event.impact);
                        return (
                          <div 
                            key={event.id || eventIdx} 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            className={`group/item relative flex flex-col rounded-md border-l-4 ${colors.border} ${colors.bg} px-2 py-1.5 text-left transition-all hover:shadow-sm hover:brightness-95 dark:hover:brightness-125 cursor-pointer mb-1 last:mb-0`}
                          >
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className={`h-1.5 w-1.5 rounded-full ${colors.dot} shrink-0`}></span>
                              <span className="text-[10px] font-bold text-gray-900 dark:text-white leading-tight truncate uppercase tracking-tight">
                                {event.currency}
                              </span>
                              <span className="text-[9px] text-gray-500 dark:text-gray-400 ml-auto font-medium">
                                {event.time}
                              </span>
                            </div>
                            <span className={`text-[10px] font-medium leading-snug line-clamp-2 ${colors.text}`}>
                              {event.event}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>

      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-dark" onClick={(e) => e.stopPropagation()}>
            <div className="relative border-b border-gray-100 p-6 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${getImpactColors(selectedEvent.impact).dot} animate-pulse`}></span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {selectedEvent.impact} Impact
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-white transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white leading-tight">
                {selectedEvent.event}
              </h3>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Date & Time</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {selectedEvent.date} @ {selectedEvent.time}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Currency</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{selectedEvent.currency}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Actual</p>
                  <p className={`text-lg font-black ${selectedEvent.actual ? 'text-brand-500' : 'text-gray-400 italic font-medium'}`}>
                    {selectedEvent.actual || 'Pending'}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Forecast</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{selectedEvent.forecast}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 uppercase dark:text-gray-400">Previous</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{selectedEvent.previous}</p>
                </div>
              </div>

              <div className="mt-8">
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="w-full rounded-xl bg-brand-500 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600 transition-all active:scale-[0.98]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
