export async function getNews(page: number = 1, pageSize: number = 20, search: string = "") {
    const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

    const defaultQuery = "inflation OR fed OR interest rates OR CPI OR GDP OR forex OR crypto OR earnings";
    const query = search ? search : defaultQuery;

    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}
    &sortBy=publishedAt
    &page=${page}
    &pageSize=${pageSize}
    &apiKey=${API_KEY}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data.totalResults);

        const mappedArticles = (data.articles || []).map((n: any) => ({
            title: n.title,
            description: n.description || "",
            source: n.source?.name || "Unknown",
            url: n.url,
            image: n.urlToImage || "/No_Image_Available.jpg",
            publishedAt: n.publishedAt ? new Date(n.publishedAt).getTime() : Date.now(),
        }));

        return {
            articles: mappedArticles,
            totalArticles: Math.min(data.totalResults || 0, 100)
        };
    } catch (err) {
        console.error("News API error:", err);
        return { articles: [], totalArticles: 0 };
    }
}