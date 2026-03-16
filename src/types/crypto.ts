export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number | null;
  market_cap_change_percentage_24h: number | null;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface SearchCoin {
  id: string;
  name: string;
  symbol: string;
  market_cap_rank: number | null;
  thumb: string;
  large: string;
}

export interface SearchResponse {
  coins: SearchCoin[];
}

export interface PortfolioEntry {
  id: string;
  symbol: string;
  name: string;
  image: string;
  amount: number;
  buyPrice: number;
}

export interface PortfolioWithLive extends PortfolioEntry {
  price: number;
  value: number;
  cost: number;
  roi: number;
  change24: number;
}

export type Currency = 'usd' | 'eur' | 'gbp';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  usd: '$',
  eur: '€',
  gbp: '£',
};

export const CURRENCIES: Currency[] = ['usd', 'eur', 'gbp'];
