import type { CoinMarket, SearchResponse, Currency } from '../types/crypto';

const API_BASE = 'https://api.coingecko.com/api/v3';
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY || '';
const TOP_COUNT = 50;

function getHeaders(): HeadersInit {
  const headers: HeadersInit = { 'Accept': 'application/json' };
  if (API_KEY) {
    headers['x-cg-demo-api-key'] = API_KEY;
  }
  return headers;
}

export async function fetchTopCoins(currency: Currency): Promise<CoinMarket[]> {
  const url = `${API_BASE}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${TOP_COUNT}&page=1&sparkline=true&price_change_percentage=24h`;
  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) {
    if (res.status === 429) throw new Error('Rate limit alcanzado. Reintentando pronto…');
    throw new Error(`API error ${res.status}`);
  }
  return res.json();
}

export async function searchCoins(query: string): Promise<SearchResponse> {
  const url = `${API_BASE}/search?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) throw new Error(`Search error ${res.status}`);
  return res.json();
}
