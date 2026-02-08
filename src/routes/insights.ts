import express from 'express';
import Insight from '../models/Insight';

const router = express.Router();

// @route   GET /api/insights/:profileId
// @desc    Get insights for a specific profile
// @access  Public
router.get('/:profileId', async (req, res) => {
    try {
        const insights = await Insight.find({ profileId: req.params.profileId });
        // If no specific insights found (e.g. for new profiles), maybe return default/mock ones or empty
        // For now, let's return what we found.
        res.json(insights);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
