import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { MODEL_NAMES } from '../constants/app.constants';
import {
    USER_ROLE_VALUES,
    USER_ROLES,
    USER_STATUSES,
    USER_STATUS_VALUES,
    UserRole,
    UserStatus,
} from '../constants/domain.constants';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    status: UserStatus;
    comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            select: false,
        },
        role: {
            type: String,
            enum: USER_ROLE_VALUES,
            default: USER_ROLES.VIEWER,
        },
        status: {
            type: String,
            enum: USER_STATUS_VALUES,
            default: USER_STATUSES.ACTIVE,
        },
    },
    { timestamps: true },
);

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (enteredPassword: string): Promise<boolean> {
    return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model<IUser>(MODEL_NAMES.USER, userSchema);
