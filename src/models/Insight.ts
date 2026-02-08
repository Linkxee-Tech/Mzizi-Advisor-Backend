import mongoose, { Document, Schema } from 'mongoose';

export interface IInsight extends Document {
    month: string;
    revenue: number;
    expenses: number;
    profileId: mongoose.Types.ObjectId; // Link to a profile, though for now we might just have global/mock data
}

const InsightSchema: Schema = new Schema({
    month: { type: String, required: true },
    revenue: { type: Number, required: true },
    expenses: { type: Number, required: true },
    profileId: { type: Schema.Types.ObjectId, ref: 'Profile' },
});

export default mongoose.model<IInsight>('Insight', InsightSchema);
