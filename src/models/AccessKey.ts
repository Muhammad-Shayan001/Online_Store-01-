import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAccessKey extends Document {
    key: string;
    role: 'admin' | 'user';
    createdBy: mongoose.Types.ObjectId;
    usedBy?: mongoose.Types.ObjectId;
    isUsed: boolean;
    expiresAt: Date;
    createdAt: Date;
}

const AccessKeySchema: Schema = new Schema({
    key: { type: String, required: true, unique: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    usedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    isUsed: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true },
}, { timestamps: true });

const AccessKey: Model<IAccessKey> = mongoose.models.AccessKey || mongoose.model<IAccessKey>('AccessKey', AccessKeySchema);

export default AccessKey;
