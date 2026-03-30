import type { MarketAnalysis } from "../services/analysisService";

type Props = {
  analysis: MarketAnalysis;
};

export default function AnalysisCard({ analysis }: Props) {
  const { score, label, color, explanation, breakdown, name, image, price, marketCap, peRatio, dividendYield, volume } = analysis;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-gray-800 p-2 flex items-center justify-center border border-gray-100 dark:border-gray-700 shadow-theme-xs">
            <img 
              src={image} 
              alt={name} 
              className="max-w-full max-h-full object-contain"
              onError={(e) => (e.currentTarget.src = "/No_Image_Available.jpg")}
            />
          </div>
          <div>
            <div className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
              {name}
              <span className="text-sm font-medium text-gray-400">({analysis.symbol})</span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xl font-bold text-gray-900 dark:text-white">${price.toLocaleString()}</span>
              <span className={`text-sm font-bold ${breakdown.trend >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                {breakdown.trend >= 0 ? '↑' : '↓'} {Math.abs(breakdown.trend)}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 md:text-right">
          <div className="px-4 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Score</div>
            <div className="text-lg font-black text-brand-500">
              {score > 0 ? `+${score}` : score}
            </div>
          </div>
        </div>
      </div>

      {/* Market Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
        <div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mb-1">Market Cap</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white">{marketCap}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mb-1">P/E Ratio</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white">{peRatio || 'N/A'}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mb-1">Div. Yield</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white">{dividendYield}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mb-1">Volume (24h)</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white">{volume}</div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center flex-grow py-6 text-center">
        <div className={`text-5xl sm:text-7xl font-black mb-4 uppercase tracking-tighter ${color}`}>
          {label}
        </div>
        <div className="w-full max-w-lg bg-gray-100 dark:bg-gray-950 h-5 rounded-full overflow-hidden mb-8 flex relative border border-gray-200 dark:border-gray-800 p-1 shadow-inner">
          {/* Neutral center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-300 dark:bg-gray-700 z-10 -ml-0.5"></div>
          
          <div 
            className={`h-full transition-all duration-1000 ease-out absolute rounded-full ${score >= 0 ? 'left-1/2' : ''}`}
            style={{ 
              width: `${Math.abs(score) / 2}%`,
              right: score < 0 ? '50%' : 'auto',
              backgroundColor: score >= 0 ? 'var(--color-success-500)' : 'var(--color-error-500)',
              boxShadow: score >= 0 ? '0 0 15px rgba(16, 185, 129, 0.4)' : '0 0 15px rgba(239, 68, 68, 0.4)'
            }}
          />
        </div>
        <div className="relative p-6 bg-brand-50/30 dark:bg-brand-500/5 rounded-2xl border border-brand-100/50 dark:border-brand-500/10">
          <svg className="absolute -top-3 -left-3 w-8 h-8 text-brand-500/20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L21.017 3V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3.0166 21L3.0166 18C3.0166 16.8954 3.91203 16 5.0166 16H8.0166C8.56888 16 9.0166 15.5523 9.0166 15V9C9.0166 8.44772 8.56888 8 8.0166 8H5.0166C3.91203 8 3.0166 7.10457 3.0166 6V3L10.0166 3V15C10.0166 18.3137 7.3303 21 4.0166 21H3.0166Z" />
          </svg>
          <p className="text-gray-700 dark:text-gray-300 text-lg font-medium leading-relaxed max-w-2xl">
            {explanation}
          </p>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-center border border-transparent hover:border-brand-500/20 transition-all">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Sentiment</div>
          <div className="text-xl font-black text-gray-900 dark:text-white">{breakdown.sentiment}%</div>
          <div className="text-[10px] text-success-500 font-bold uppercase tracking-tighter mt-1">Bullish Bias</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-center border border-transparent hover:border-brand-500/20 transition-all">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Insider</div>
          <div className={`text-xl font-black ${breakdown.insiderBias === 'Buying' ? 'text-success-500' : breakdown.insiderBias === 'Selling' ? 'text-error-500' : 'text-gray-500'}`}>
            {breakdown.insiderBias}
          </div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mt-1">Transaction Flow</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-center border border-transparent hover:border-brand-500/20 transition-all">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Analysts</div>
          <div className="text-xl font-black text-gray-900 dark:text-white">
            {Math.round((breakdown.analystRating.buy / (breakdown.analystRating.buy + breakdown.analystRating.hold + breakdown.analystRating.sell)) * 100)}%
          </div>
          <div className="text-[10px] text-brand-500 font-bold uppercase tracking-tighter mt-1">Buy Rating</div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-center border border-transparent hover:border-brand-500/20 transition-all">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Trend Signal</div>
          <div className={`text-xl font-black ${breakdown.trend >= 0 ? 'text-success-500' : 'text-error-500'}`}>
            {breakdown.trend >= 0 ? '+' : ''}{breakdown.trend}%
          </div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mt-1">Short Term</div>
        </div>
      </div>
    </div>
  );
}
