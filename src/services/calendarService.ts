import csvData from '../assets/economic_events_2026.csv?raw';

export interface EconomicEvent {
  id: string;
  date: string;
  time: string;
  currency: string;
  event: string;
  impact: 'High' | 'Medium' | 'Low';
  actual: string | null;
  forecast: string;
  previous: string;
}

function parseCSV(csv: string): EconomicEvent[] {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const event: Record<string, string | null> = {};
    headers.forEach((header, index) => {
      let value: any = values[index];
      if (value === undefined || value === '') {
        value = null;
      }
      event[header.trim()] = value;
    });
    
    // Ensure impact is correctly typed
    const impact = event.impact;
    const typedImpact: 'High' | 'Medium' | 'Low' = (impact === 'High' || impact === 'Medium' || impact === 'Low') ? impact : 'Low';

    return {
      id: event.id || '',
      date: event.date || '',
      time: event.time || '',
      currency: event.currency || '',
      event: event.event || '',
      impact: typedImpact,
      actual: event.actual,
      forecast: event.forecast || '',
      previous: event.previous || ''
    };
  });
}

export async function getEconomicCalendar(startDate?: string, endDate?: string): Promise<EconomicEvent[]> {
  try {
    const allEvents = parseCSV(csvData);
    
    let filtered = allEvents;
    if (startDate) filtered = filtered.filter(e => e.date >= startDate);
    if (endDate) filtered = filtered.filter(e => e.date <= endDate);
    
    return filtered.sort((a, b) => {
      const dateDiff = new Date(a.date).getTime() - new Date(b.date).getTime();
      if (dateDiff !== 0) return dateDiff;
      return a.time.localeCompare(b.time);
    });
  } catch (err) {
    console.error("Error processing economic calendar CSV:", err);
    return [];
  }
}
