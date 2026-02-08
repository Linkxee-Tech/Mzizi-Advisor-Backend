import mongoose, { Document, Schema } from 'mongoose';

export interface ICurrency extends Document {
    code: string;
    symbol: string;
    name: string;
}

const CurrencySchema: Schema = new Schema({
    code: { type: String, required: true, unique: true },
    symbol: { type: String, required: true },
    name: { type: String, required: true },
});

export default mongoose.model<ICurrency>('Currency', CurrencySchema);
