import express from 'express';
import { createUser, loginUser } from '../controllers/user.controller';
import { authorizeRoles } from '../middleware/role.middleware';
import { protect } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { createUserSchema, loginUserSchema } from '../validators/user.validation';
import { ROUTE_PATHS } from '../constants/app.constants';
import { USER_ROLES } from '../constants/domain.constants';
import { loginRateLimiter } from '../middleware/security.middleware';

const router = express.Router();
router.post(ROUTE_PATHS.LOGIN, loginRateLimiter, validateRequest(loginUserSchema), loginUser);
router.post(
    ROUTE_PATHS.CREATE,
    protect,
    authorizeRoles(USER_ROLES.ADMIN),
    validateRequest(createUserSchema),
    createUser,
);

export default router;
