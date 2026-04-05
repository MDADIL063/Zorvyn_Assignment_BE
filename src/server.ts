import dotenv from 'dotenv';
import app from './app';
import connectDB from './config/db';
import { APP_DEFAULTS, APP_MESSAGES, ENV_KEYS } from './constants/app.constants';

dotenv.config();

connectDB();

const PORT = Number(process.env[ENV_KEYS.PORT] ?? APP_DEFAULTS.PORT);

app.listen(PORT, () => {
    console.log(`${APP_MESSAGES.SERVER_RUNNING} ${PORT}`);
});
