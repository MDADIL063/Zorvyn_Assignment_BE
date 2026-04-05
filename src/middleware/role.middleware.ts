import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../constants/app.constants';
import { UserRole } from '../constants/domain.constants';

/**
 * Authorizes requests for users that belong to at least one allowed role.
 */
export const authorizeRoles = (...allowedRoles: UserRole[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const user = req.user;

            if (!user || !allowedRoles.includes(user.role)) {
                return res.status(HTTP_STATUS.FORBIDDEN).json({
                    message: RESPONSE_MESSAGES.ACCESS_DENIED,
                });
            }

            next();
        } catch (error) {
            res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.ROLE_MIDDLEWARE_ERROR });
        }
    };
};
