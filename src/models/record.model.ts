import mongoose, { Schema, Document } from 'mongoose';
import { MODEL_NAMES } from '../constants/app.constants';
import { RecordType, RECORD_TYPE_VALUES } from '../constants/domain.constants';

export interface IRecord extends Document {
    amount: number;
    type: RecordType;
    category: string;
    date: Date;
    note?: string;
}

const recordSchema = new Schema<IRecord>(
    {
        amount: {
            type: Number,
            required: true,
        },
        type: {
            type: String,
            enum: RECORD_TYPE_VALUES,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        note: {
            type: String,
        },
    },
    { timestamps: true },
);

export const Record = mongoose.model<IRecord>(MODEL_NAMES.RECORD, recordSchema);
