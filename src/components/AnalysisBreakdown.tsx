import type { MarketAnalysis } from "../services/analysisService";

type Props = {
  analysis: MarketAnalysis;
};

export default function AnalysisBreakdown({ analysis }: Props) {
  const { breakdown, peRatio, dividendYield, marketCap } = analysis;
  const totalAnalysts = breakdown.analystRating.buy + breakdown.analystRating.hold + breakdown.analystRating.sell;

  return (
    <div className="space-y-6">
      {/* Detailed Analysis Numbers */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Market Valuation</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Market Capitalization</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{marketCap}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">P/E Ratio (TTM)</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{peRatio || 'N/A'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Dividend Yield</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{dividendYield}</span>
          </div>
        </div>
      </div>

      {/* Analyst Rating Distribution */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Analyst Recommendations</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Buy / Outperform</span>
            <span className="font-bold text-success-500">{breakdown.analystRating.buy}</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-950 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-success-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" style={{ width: `${(breakdown.analystRating.buy / totalAnalysts) * 100}%` }} />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Hold / Neutral</span>
            <span className="font-bold text-gray-500">{breakdown.analystRating.hold}</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-950 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-gray-400" style={{ width: `${(breakdown.analystRating.hold / totalAnalysts) * 100}%` }} />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Sell / Underperform</span>
            <span className="font-bold text-error-500">{breakdown.analystRating.sell}</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-950 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-error-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" style={{ width: `${(breakdown.analystRating.sell / totalAnalysts) * 100}%` }} />
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-800 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase">
          <span>Total Coverage</span>
          <span className="text-gray-600 dark:text-gray-300">{totalAnalysts} Analysts</span>
        </div>
      </div>

      {/* Sentiment Metrics */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Sentiment Distribution</h3>
        <div className="flex items-center justify-between py-2">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-success-500">{breakdown.sentiment}%</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">News Sentiment</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-2xl font-black text-brand-500">{100 - breakdown.sentiment}%</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Social Media</span>
          </div>
        </div>
        <div className="w-full h-3 flex rounded-full overflow-hidden mt-4 p-0.5 bg-gray-100 dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
            <div className="h-full bg-success-500 rounded-l-full" style={{ width: `${breakdown.sentiment}%` }} />
            <div className="h-full bg-brand-500 rounded-r-full" style={{ width: `${100 - breakdown.sentiment}%` }} />
        </div>
      </div>

      {/* Insider Pressure */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Insider Activity</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className={`p-4 rounded-xl text-center border transition-all ${breakdown.insiderBias === 'Buying' ? 'bg-success-50 border-success-100 dark:bg-success-500/10 dark:border-success-500/20' : 'bg-gray-50 border-gray-100 dark:bg-gray-800 dark:border-gray-700'}`}>
            <div className={`text-[10px] font-black uppercase mb-1 ${breakdown.insiderBias === 'Buying' ? 'text-success-600' : 'text-gray-400'}`}>Buy Signal</div>
            <div className="text-lg font-black text-gray-900 dark:text-white">{breakdown.insiderBias === 'Buying' ? 'Strong' : 'Low'}</div>
          </div>
          <div className={`p-4 rounded-xl text-center border transition-all ${breakdown.insiderBias === 'Selling' ? 'bg-error-50 border-error-100 dark:bg-error-500/10 dark:border-error-500/20' : 'bg-gray-50 border-gray-100 dark:bg-gray-800 dark:border-gray-700'}`}>
            <div className={`text-[10px] font-black uppercase mb-1 ${breakdown.insiderBias === 'Selling' ? 'text-error-600' : 'text-gray-400'}`}>Sell Signal</div>
            <div className="text-lg font-black text-gray-900 dark:text-white">{breakdown.insiderBias === 'Selling' ? 'Strong' : 'Low'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
