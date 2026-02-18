import express from 'express';
import cryptoService from '../services/cryptoService.js';

const router = express.Router();

/**
 * GET /api/crypto/top
 * Récupère les top cryptos
 */
router.get('/top', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const cryptos = await cryptoService.getTopCryptos(limit);

        res.json({
            success: true,
            count: cryptos.length,
            data: cryptos
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/crypto/details/:id
 * Récupère les détails d'une crypto
 */
router.get('/details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const details = await cryptoService.getCryptoDetails(id);

        res.json({
            success: true,
            data: details
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/crypto/history/:id
 * Récupère l'historique des prix
 */
router.get('/history/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const days = parseInt(req.query.days) || 7;
        const history = await cryptoService.getCryptoHistory(id, days);

        res.json({
            success: true,
            data: history
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/crypto/trending
 * Récupère les cryptos tendances
 */
router.get('/trending', async (req, res) => {
    try {
        const trending = await cryptoService.getTrendingCoins();

        res.json({
            success: true,
            count: trending.length,
            data: trending
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/crypto/search
 * Recherche de cryptos
 */
router.get('/search', async (req, res) => {
    try {
        const { q } = req.query;

        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const results = await cryptoService.searchCryptos(q);

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;