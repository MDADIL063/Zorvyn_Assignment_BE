import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV_KEYS, HTTP_STATUS, RESPONSE_MESSAGES, TOKEN_CONFIG } from '../constants/app.constants';
import { UserRole } from '../constants/domain.constants';
import { getRequiredEnv } from '../utils/env';

interface JwtUserPayload {
    id: string;
    role: UserRole;
}

export interface AuthRequest extends Request {
    user?: JwtUserPayload;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        const [scheme, token] = authHeader?.split(' ') ?? [];

        if (!token || scheme !== TOKEN_CONFIG.BEARER_PREFIX) {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({ message: RESPONSE_MESSAGES.NOT_AUTHORIZED });
        }

        const jwtSecret = getRequiredEnv(ENV_KEYS.JWT_SECRET);

        const decoded = jwt.verify(token, jwtSecret, {
            algorithms: [TOKEN_CONFIG.JWT_ALGORITHM],
        });

        if (typeof decoded === 'string' || !('id' in decoded) || !('role' in decoded)) {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({ message: RESPONSE_MESSAGES.INVALID_TOKEN });
        }

        req.user = {
            id: String(decoded.id),
            role: decoded.role as UserRole,
        };
        next();
    } catch (error) {
        const message =
            error instanceof Error && error.message.includes(ENV_KEYS.JWT_SECRET)
                ? RESPONSE_MESSAGES.SERVER_CONFIGURATION_ERROR
                : RESPONSE_MESSAGES.INVALID_TOKEN;

        const status =
            message === RESPONSE_MESSAGES.SERVER_CONFIGURATION_ERROR ? HTTP_STATUS.INTERNAL_SERVER_ERROR : HTTP_STATUS.UNAUTHORIZED;

        res.status(status).json({ message });
    }
};
