import express from 'express';
import { getSummary } from '../controllers/dashboard.controller';
import { authorizeRoles } from '../middleware/role.middleware';
import { protect } from '../middleware/auth.middleware';
import { ROUTE_PATHS } from '../constants/app.constants';
import { USER_ROLES } from '../constants/domain.constants';

const router = express.Router();

// Analyst + Admin access (protected)
router.get(ROUTE_PATHS.ROOT, protect, authorizeRoles(USER_ROLES.ADMIN, USER_ROLES.ANALYST), getSummary);

export default router;
