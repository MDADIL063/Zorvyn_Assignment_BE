import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { APP_DEFAULTS, RESPONSE_MESSAGES, SECURITY_CONFIG } from '../constants/app.constants';

const rateLimitWindowMs =
    SECURITY_CONFIG.RATE_LIMIT_WINDOW_MINUTES * APP_DEFAULTS.SECONDS_IN_MINUTE * APP_DEFAULTS.MILLISECONDS_IN_SECOND;

/**
 * Global security headers middleware.
 */
export const securityHeaders = helmet();

/**
 * Login throttling middleware to reduce brute-force attempts.
 */
export const loginRateLimiter = rateLimit({
    windowMs: rateLimitWindowMs,
    max: SECURITY_CONFIG.RATE_LIMIT_MAX_LOGIN_ATTEMPTS,
    standardHeaders: SECURITY_CONFIG.RATE_LIMIT_STANDARD_HEADERS,
    legacyHeaders: SECURITY_CONFIG.RATE_LIMIT_LEGACY_HEADERS,
    message: {
        message: RESPONSE_MESSAGES.LOGIN_RATE_LIMIT_EXCEEDED,
    },
});
