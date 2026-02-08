import mongoose, { Document, Schema } from 'mongoose';

export interface IProfile extends Document {
    ownerName: string;
    businessName: string;
    businessType: string;
    country: string;
    currency: string;
    revenueRange: string;
    teamSize: string;
    primaryStrength: string;
    goals: string[];
}

const ProfileSchema: Schema = new Schema({
    ownerName: { type: String, required: true },
    businessName: { type: String, required: true },
    businessType: { type: String, required: true },
    country: { type: String, required: true },
    currency: { type: String, required: true },
    revenueRange: { type: String, required: true },
    teamSize: { type: String, required: true },
    primaryStrength: { type: String, required: true },
    goals: [{ type: String }],
});

export default mongoose.model<IProfile>('Profile', ProfileSchema);
