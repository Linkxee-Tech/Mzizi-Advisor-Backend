import express from 'express';
import Currency from '../models/Currency';
import Tool from '../models/Tool';

const router = express.Router();

// @route   GET /api/meta/currencies
// @desc    Get all currencies
// @access  Public
router.get('/currencies', async (req, res) => {
    try {
        const currencies = await Currency.find({});
        res.json(currencies);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   GET /api/meta/tools
// @desc    Get all tools
// @access  Public
router.get('/tools', async (req, res) => {
    try {
        const tools = await Tool.find({});
        res.json(tools);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
