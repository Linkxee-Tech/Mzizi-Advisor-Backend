import express from 'express';
import Profile, { IProfile } from '../models/Profile';

const router = express.Router();

// @route   GET /api/profiles
// @desc    Get all profiles (for demo/login selection)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const profiles = await Profile.find({});
        res.json(profiles);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   GET /api/profiles/:id
// @desc    Get profile by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const profile = await Profile.findById(req.params.id);
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.json(profile);
    } catch (err) {
        console.error(err);
        if ((err as any).kind === 'ObjectId') {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/profiles
// @desc    Create new profile
// @access  Public
router.post('/', async (req, res) => {
    try {
        const newProfile = new Profile(req.body);
        const profile = await newProfile.save();
        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   PUT /api/profiles/:id
// @desc    Update profile
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const profile = await Profile.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
