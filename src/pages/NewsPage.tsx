import { useEffect, useState } from "react";
import { getNews } from "../services/newsService";
import NewsCard from "../components/NewsCard";

const ITEMS_PER_PAGE = 20;

export default function NewsPage() {
    const [news, setNews] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalArticles, setTotalArticles] = useState(0);
    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");

    const totalPages = Math.max(1, Math.ceil(totalArticles / ITEMS_PER_PAGE));

    useEffect(() => {
        document.title = "MarketDash - News";
    }, []);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        getNews(currentPage, ITEMS_PER_PAGE, appliedSearch)
            .then((res) => {
                if (isMounted) {
                    setNews(res.articles);
                    setTotalArticles(res.totalArticles);
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => { isMounted = false; };
    }, [currentPage, appliedSearch]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setAppliedSearch(search);
        setCurrentPage(1);
    };

    const handleReset = () => {
        setSearch("");
        setAppliedSearch("");
        setCurrentPage(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-gray-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-theme-sm">
                <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 md:max-w-md">
                    <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Search news..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 dark:bg-gray-950 dark:border-gray-800 dark:text-white transition-all"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-brand-500 text-white p-2.5 rounded-lg hover:bg-brand-600 shadow-theme-sm transition-all flex items-center justify-center group"
                    >
                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    {(search || appliedSearch) && (
                        <button
                            type="button"
                            onClick={handleReset}
                            className="bg-gray-100 text-gray-600 p-2.5 rounded-lg hover:bg-gray-200 shadow-theme-sm transition-all flex items-center justify-center group dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                            title="Reset search"
                        >
                            <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </form>

                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-gray-950 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-800 whitespace-nowrap">
                            {totalArticles} Results
                        </span>
                    </div>
                    <span className="hidden md:block h-8 w-px bg-gray-200 dark:bg-gray-800 mx-2"></span>
                    <div className="text-right">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Market News</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Latest updates from financial markets</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap">
                <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-bold bg-white border border-gray-200 rounded-lg text-gray-600 hover:border-brand-500 hover:text-brand-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all dark:bg-gray-dark dark:border-gray-800 dark:text-gray-400"
                >
                    Previous
                </button>

                <div className="flex gap-2">
                    {totalPages > 0 && Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
                        let pageNum = idx + 1;
                        if (totalPages > 5 && currentPage > 3) {
                            pageNum = currentPage - 2 + idx;
                        }
                        if (pageNum < 1) pageNum = idx + 1;
                        if (pageNum > totalPages) pageNum = totalPages - Math.min(5, totalPages) + 1 + idx;
                        
                        return (
                            <button
                                key={pageNum}
                                onClick={() => setCurrentPage(pageNum)}
                                className={`px-4 py-2 text-sm font-bold rounded-lg border transition-all ${
                                    currentPage === pageNum
                                        ? "bg-brand-500 border-brand-500 text-white shadow-theme-sm"
                                        : "bg-white border-gray-200 text-gray-600 hover:border-brand-500 hover:text-brand-500 dark:bg-gray-dark dark:border-gray-800 dark:text-gray-400"
                                }`}
                            >
                                {pageNum}
                            </button>
                        );
                    })}
                </div>

                <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-sm font-bold bg-white border border-gray-200 rounded-lg text-gray-600 hover:border-brand-500 hover:text-brand-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all dark:bg-gray-dark dark:border-gray-800 dark:text-gray-400"
                >
                    Next
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="rounded-xl border border-gray-100 bg-white/50 p-5 shadow-theme-sm animate-pulse dark:bg-gray-dark/50 dark:border-gray-800 h-80 flex flex-col">
                            <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 rounded-lg mb-4"></div>
                            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-3"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full mb-2"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-5/6"></div>
                        </div>
                    ))}
                </div>
            ) : news.length === 0 ? (
                <div className="p-16 text-center rounded-xl border border-gray-200 bg-white dark:bg-gray-dark dark:border-gray-800 shadow-theme-sm">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-950 text-gray-300 dark:text-gray-700 mb-6 border border-gray-100 dark:border-gray-800">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No News Available</h4>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                        We couldn't find any news articles for this page. Try going back to the first page.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                    {news.map((item, i) => (
                        <NewsCard key={`${item.url}-${i}`} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}