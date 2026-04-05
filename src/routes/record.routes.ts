import express from 'express';
import { createRecord, getRecords, updateRecord, deleteRecord } from '../controllers/record.controller';
import { authorizeRoles } from '../middleware/role.middleware';
import { protect } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import {
    createRecordSchema,
    deleteRecordSchema,
    getRecordsSchema,
    updateRecordSchema,
} from '../validators/record.validation';
import { ROUTE_PATHS } from '../constants/app.constants';
import { USER_ROLES } from '../constants/domain.constants';

const router = express.Router();

router.post(
    ROUTE_PATHS.ROOT,
    protect,
    authorizeRoles(USER_ROLES.ADMIN),
    validateRequest(createRecordSchema),
    createRecord,
);

router.get(
    ROUTE_PATHS.ROOT,
    protect,
    authorizeRoles(USER_ROLES.ADMIN, USER_ROLES.ANALYST),
    validateRequest(getRecordsSchema),
    getRecords,
);

router.put(
    ROUTE_PATHS.BY_ID,
    protect,
    authorizeRoles(USER_ROLES.ADMIN),
    validateRequest(updateRecordSchema),
    updateRecord,
);

router.delete(
    ROUTE_PATHS.BY_ID,
    protect,
    authorizeRoles(USER_ROLES.ADMIN),
    validateRequest(deleteRecordSchema),
    deleteRecord,
);

export default router;
