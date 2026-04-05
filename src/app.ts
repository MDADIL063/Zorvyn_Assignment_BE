import express from 'express';
import cors from 'cors';
import userRoutes from './routes/user.routes';
import recordRoutes from './routes/record.routes';
import dashboardRoutes from './routes/dashboard.routes';
import dotenv from 'dotenv';
import { API_PATHS, APP_MESSAGES, ROUTE_PATHS } from './constants/app.constants';
import { securityHeaders } from './middleware/security.middleware';
import { requestLogger } from './middleware/logging.middleware';
dotenv.config();

const app = express();
app.use(securityHeaders);
app.use(express.json());
app.use(cors());
app.use(requestLogger);
app.use(API_PATHS.USERS, userRoutes);
app.use(API_PATHS.RECORDS, recordRoutes);
app.use(API_PATHS.DASHBOARD, dashboardRoutes);

app.get(ROUTE_PATHS.ROOT, (req, res) => {
    res.send(APP_MESSAGES.API_RUNNING);
});

export default app;
