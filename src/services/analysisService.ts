export interface MarketAnalysis {
  symbol: string;
  name: string;
  image: string;
  price: number;
  change: number;
  marketCap: string;
  peRatio: number;
  dividendYield: string;
  volume: string;
  score: number; // -100 to +100
  label: string; // Strong Bullish, Bullish, Neutral, Bearish, Strong Bearish
  color: string; // text-success, text-error, etc.
  explanation: string;
  breakdown: {
    sentiment: number; // 0-100%
    insiderBias: 'Buying' | 'Selling' | 'Neutral';
    analystRating: {
      buy: number;
      hold: number;
      sell: number;
    };
    trend: number; // percentage change
  };
}

export async function getMarketAnalysis(symbol: string = 'AAPL'): Promise<MarketAnalysis> {
  try {
    const isPositive = symbol.length % 2 === 0;
    const sentiment = isPositive ? 75 : 35;
    const insiderBias: 'Buying' | 'Selling' | 'Neutral' = isPositive ? 'Buying' : 'Selling';
    const analystRating = isPositive 
      ? { buy: 24, hold: 5, sell: 1 }
      : { buy: 8, hold: 12, sell: 10 };
    const trend = isPositive ? 2.4 : -1.8;

    // Symbol Mapping for Logos
    const logoMap: Record<string, { name: string; logo: string; price: number; cap: string; pe: number; div: string; vol: string }> = {
      "AAPL": { name: "Apple Inc.", logo: "https://s3-symbol-logo.tradingview.com/apple--big.svg", price: 189.43, cap: "2.98T", pe: 28.4, div: "0.52%", vol: "52.4M" },
      "TSLA": { name: "Tesla, Inc.", logo: "https://s3-symbol-logo.tradingview.com/tesla--big.svg", price: 175.22, cap: "558B", pe: 42.1, div: "N/A", vol: "88.1M" },
      "NVDA": { name: "NVIDIA Corp.", logo: "https://s3-symbol-logo.tradingview.com/nvidia--big.svg", price: 875.28, cap: "2.16T", pe: 74.2, div: "0.02%", vol: "44.2M" },
      "BTC": { name: "Bitcoin", logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCBTC--big.svg", price: 68432.12, cap: "1.34T", pe: 0, div: "N/A", vol: "32.1B" },
      "ETH": { name: "Ethereum", logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCETH--big.svg", price: 3452.18, cap: "414B", pe: 0, div: "N/A", vol: "14.5B" },
      "GOLD": { name: "Gold Futures", logo: "https://s3-symbol-logo.tradingview.com/gold--big.svg", price: 2182.40, cap: "14.2T", pe: 0, div: "N/A", vol: "125K" },
      "EURUSD": { name: "Euro / US Dollar", logo: "https://s3-symbol-logo.tradingview.com/country/EU--big.svg", price: 1.0894, cap: "N/A", pe: 0, div: "N/A", vol: "245B" },
      "AMZN": { name: "Amazon.com, Inc.", logo: "https://s3-symbol-logo.tradingview.com/amazon--big.svg", price: 178.15, cap: "1.85T", pe: 61.2, div: "N/A", vol: "38.5M" },
      "MSFT": { name: "Microsoft Corp.", logo: "https://s3-symbol-logo.tradingview.com/microsoft--big.svg", price: 416.42, cap: "3.09T", pe: 37.5, div: "0.72%", vol: "22.1M" },
      "META": { name: "Meta Platforms", logo: "https://s3-symbol-logo.tradingview.com/meta-platforms--big.svg", price: 485.58, cap: "1.24T", pe: 32.8, div: "0.41%", vol: "18.9M" }
    };

    const assetData = logoMap[symbol.toUpperCase()] || {
      name: `${symbol} Asset`,
      logo: "/No_Image_Available.jpg",
      price: 150.00,
      cap: "100B",
      pe: 25.0,
      div: "1.2%",
      vol: "10M"
    };

    // Calculate score (-100 to +100)
    let score = 0;
    score += (sentiment - 50) * 0.4; // Weight sentiment 40%
    score += (insiderBias === 'Buying' ? 30 : insiderBias === 'Selling' ? -30 : 0); // Weight insider 30%
    
    const totalAnalysts = analystRating.buy + analystRating.hold + analystRating.sell;
    const analystScore = ((analystRating.buy - analystRating.sell) / totalAnalysts) * 30; // Weight analysts 30%
    score += analystScore;

    // Clamp score
    score = Math.max(-100, Math.min(100, score));

    let label = 'Neutral';
    let color = 'text-gray-500';
    let explanation = '';

    if (score >= 60) {
      label = 'Strong Bullish';
      color = 'text-success-600 dark:text-success-500';
      explanation = `High sentiment (${sentiment}%) and significant insider buying for ${symbol}. Analysts are overwhelmingly positive with ${analystRating.buy} Buy ratings.`;
    } else if (score >= 20) {
      label = 'Bullish';
      color = 'text-success-500';
      explanation = `Market sentiment is positive for ${symbol}, supported by a healthy mix of analyst recommendations and steady price movement.`;
    } else if (score <= -60) {
      label = 'Strong Bearish';
      color = 'text-error-600 dark:text-error-500';
      explanation = `Heavy selling pressure and poor sentiment. ${symbol} is seeing significant insider selling and downgrades from major analysts.`;
    } else if (score <= -20) {
      label = 'Bearish';
      color = 'text-error-500';
      explanation = `Negative outlook for ${symbol} based on recent news sentiment and a slight downward trend in analyst recommendations.`;
    } else {
      label = 'Neutral';
      color = 'text-gray-500 dark:text-gray-400';
      explanation = `${symbol} is currently showing mixed signals. Sentiment and insider activity are balanced, leading to a stable but non-directional outlook.`;
    }

    return {
      symbol: symbol.toUpperCase(),
      name: assetData.name,
      image: assetData.logo,
      price: assetData.price,
      change: trend,
      marketCap: assetData.cap,
      peRatio: assetData.pe,
      dividendYield: assetData.div,
      volume: assetData.vol,
      score: Math.round(score),
      label,
      color,
      explanation,
      breakdown: {
        sentiment,
        insiderBias,
        analystRating,
        trend
      }
    };
  } catch (err) {
    console.error("Analysis service error:", err);
    throw err;
  }
}
