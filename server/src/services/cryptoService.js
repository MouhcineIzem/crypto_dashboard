import axios from 'axios';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

class CryptoService {
    constructor() {
        this.baseURL = COINGECKO_API;
    }

    /**
     * Récupère les top cryptos par market cap
     * @param {number} limit - Nombre de cryptos à récupérer
     */
    async getTopCryptos(limit = 10) {
        try {
            const response = await axios.get(`${this.baseURL}/coins/markets`, {
                params: {
                    vs_currency: 'usd',
                    order: 'market_cap_desc',
                    per_page: limit,
                    page: 1,
                    sparkline: true, // Pour les mini graphiques
                    price_change_percentage: '1h,24h,7d'
                }
            });

            return response.data.map(coin => ({
                id: coin.id,
                symbol: coin.symbol.toUpperCase(),
                name: coin.name,
                image: coin.image,
                current_price: coin.current_price,
                market_cap: coin.market_cap,
                market_cap_rank: coin.market_cap_rank,
                price_change_percentage_1h: coin.price_change_percentage_1h_in_currency,
                price_change_percentage_24h: coin.price_change_percentage_24h,
                price_change_percentage_7d: coin.price_change_percentage_7d_in_currency,
                sparkline: coin.sparkline_in_7d.price,
                last_updated: coin.last_updated
            }));
        } catch (error) {
            console.error('Error fetching top cryptos:', error.message);
            throw new Error('Failed to fetch cryptocurrency data');
        }
    }

    /**
     * Récupère les détails d'une crypto spécifique
     * @param {string} coinId - ID de la crypto (ex: 'bitcoin')
     */
    async getCryptoDetails(coinId) {
        try {
            const response = await axios.get(`${this.baseURL}/coins/${coinId}`, {
                params: {
                    localization: false,
                    tickers: false,
                    community_data: false,
                    developer_data: false
                }
            });

            const coin = response.data;
            return {
                id: coin.id,
                symbol: coin.symbol.toUpperCase(),
                name: coin.name,
                image: coin.image.large,
                description: coin.description.en.split('.')[0], // Première phrase seulement
                current_price: coin.market_data.current_price.usd,
                market_cap: coin.market_data.market_cap.usd,
                market_cap_rank: coin.market_cap_rank,
                total_volume: coin.market_data.total_volume.usd,
                high_24h: coin.market_data.high_24h.usd,
                low_24h: coin.market_data.low_24h.usd,
                price_change_24h: coin.market_data.price_change_24h,
                price_change_percentage_24h: coin.market_data.price_change_percentage_24h,
                circulating_supply: coin.market_data.circulating_supply,
                total_supply: coin.market_data.total_supply,
                ath: coin.market_data.ath.usd,
                ath_date: coin.market_data.ath_date.usd,
                last_updated: coin.last_updated
            };
        } catch (error) {
            console.error(`Error fetching details for ${coinId}:`, error.message);
            throw new Error(`Failed to fetch details for ${coinId}`);
        }
    }

    /**
     * Récupère l'historique des prix
     * @param {string} coinId - ID de la crypto
     * @param {number} days - Nombre de jours (1, 7, 30, 90, 365, max)
     */
    async getCryptoHistory(coinId, days = 7) {
        try {
            const response = await axios.get(`${this.baseURL}/coins/${coinId}/market_chart`, {
                params: {
                    vs_currency: 'usd',
                    days: days,
                    interval: days === 1 ? 'hourly' : 'daily'
                }
            });

            return {
                prices: response.data.prices.map(([timestamp, price]) => ({
                    timestamp,
                    date: new Date(timestamp).toISOString(),
                    price
                })),
                market_caps: response.data.market_caps.map(([timestamp, cap]) => ({
                    timestamp,
                    market_cap: cap
                })),
                total_volumes: response.data.total_volumes.map(([timestamp, volume]) => ({
                    timestamp,
                    volume
                }))
            };
        } catch (error) {
            console.error(`Error fetching history for ${coinId}:`, error.message);
            throw new Error(`Failed to fetch price history for ${coinId}`);
        }
    }

    /**
     * Récupère les tendances (trending coins)
     */
    async getTrendingCoins() {
        try {
            const response = await axios.get(`${this.baseURL}/search/trending`);

            return response.data.coins.map(item => ({
                id: item.item.id,
                name: item.item.name,
                symbol: item.item.symbol,
                market_cap_rank: item.item.market_cap_rank,
                thumb: item.item.thumb,
                price_btc: item.item.price_btc
            }));
        } catch (error) {
            console.error('Error fetching trending coins:', error.message);
            throw new Error('Failed to fetch trending coins');
        }
    }

    /**
     * Recherche de cryptos
     * @param {string} query - Terme de recherche
     */
    async searchCryptos(query) {
        try {
            const response = await axios.get(`${this.baseURL}/search`, {
                params: { query }
            });

            return response.data.coins.slice(0, 10).map(coin => ({
                id: coin.id,
                name: coin.name,
                symbol: coin.symbol.toUpperCase(),
                market_cap_rank: coin.market_cap_rank,
                thumb: coin.thumb
            }));
        } catch (error) {
            console.error('Error searching cryptos:', error.message);
            throw new Error('Failed to search cryptocurrencies');
        }
    }
}

export default new CryptoService();