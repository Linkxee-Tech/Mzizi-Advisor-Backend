import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db';
import Profile from '../models/Profile';
import Currency from '../models/Currency';
import Tool from '../models/Tool';
import Insight from '../models/Insight';
import { PROFILES, CURRENCIES, TOOLS, INSIGHTS } from './data';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        console.log('Clearing database...');
        await Profile.deleteMany({});
        await Currency.deleteMany({});
        await Tool.deleteMany({});
        await Insight.deleteMany({});

        console.log('Seeding currencies...');
        await Currency.insertMany(CURRENCIES);

        console.log('Seeding tools...');
        await Tool.insertMany(TOOLS);

        console.log('Seeding profiles...');
        const createdProfiles = await Profile.insertMany(PROFILES);

        console.log('Seeding insights...');
        // For demo purposes, we'll just add the insights for the first profile or generic
        const firstProfile = createdProfiles[0];

        // Map the simple insights data to the schema
        const insightsData = INSIGHTS.map(item => ({
            month: item.name,
            revenue: item.revenue,
            expenses: item.expenses,
            profileId: firstProfile._id
        }));

        await Insight.insertMany(insightsData);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error}`);
        process.exit(1);
    }
};

seedData();
