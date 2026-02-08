import mongoose, { Document, Schema } from 'mongoose';

export interface ITool extends Document {
    id: string;
    title: string;
    desc: string;
    icon: string;
}

const ToolSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    icon: { type: String, required: true },
});

export default mongoose.model<ITool>('Tool', ToolSchema);
