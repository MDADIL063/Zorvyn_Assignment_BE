import { Request } from 'express';
import morgan from 'morgan';
import { LOGGING_CONFIG, ROUTE_PATHS } from '../constants/app.constants';

const skipHealthCheck = (req: Request): boolean => {
    if (!LOGGING_CONFIG.SKIP_HEALTH_CHECK) {
        return false;
    }

    return req.path === ROUTE_PATHS.ROOT;
};

/**
 * HTTP request logger middleware.
 */
export const requestLogger = morgan(LOGGING_CONFIG.FORMAT, {
    skip: skipHealthCheck,
});
