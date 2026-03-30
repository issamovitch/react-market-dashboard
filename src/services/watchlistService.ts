const KEY = "watchlist";

export function getWatchlist() {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
}

export function addToWatchlist(item: any) {
    const list = getWatchlist();

    const exists = list.find((i: any) => i.id === item.id);
    if (exists) return;

    const updated = [...list, item];
    localStorage.setItem(KEY, JSON.stringify(updated));
}

export function removeFromWatchlist(id: string) {
    const list = getWatchlist();
    const updated = list.filter((i: any) => i.id !== id);
    localStorage.setItem(KEY, JSON.stringify(updated));
}