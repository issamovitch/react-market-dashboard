type Props = {
    data: any[];
};

export default function TrendSignal({ data }: Props) {
    if (!data.length) return null;

    const top = data.slice(0, 10);

    const avg =
        top.reduce((acc, item) => acc + item.price_change_percentage_24h, 0) /
        top.length;

    const signal = avg > 0 ? "Bullish" : "Bearish";

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
            <div className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Trend Signal
            </div>

            <div className={`text-4xl font-extrabold flex items-center gap-3 ${
                signal === "Bullish" ? "text-success-600 dark:text-success-500" : "text-error-600 dark:text-error-500"
            }`}>
                {signal === "Bullish" ? "📈 Bullish" : "📉 Bearish"}
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
                Aggregated market direction based on the weighted 24h performance of the top 10 assets.
            </p>
            
            <div className="mt-8 flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                Calculated In Real-time
            </div>
        </div>
    );
}