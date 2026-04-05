import mongoose from 'mongoose';
import { APP_DEFAULTS, APP_MESSAGES, ENV_KEYS } from '../constants/app.constants';
import { getRequiredEnv } from '../utils/env';

const connectDB = async (): Promise<void> => {
    try {
        const mongoUri = getRequiredEnv(ENV_KEYS.MONGO_URI);
        await mongoose.connect(mongoUri);
        console.log(APP_MESSAGES.MONGODB_CONNECTED);
    } catch (error) {
        process.exit(APP_DEFAULTS.PROCESS_EXIT_FAILURE_CODE);
    }
};

export default connectDB;
