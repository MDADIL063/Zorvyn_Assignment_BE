import Joi from 'joi';
import { VALIDATION_LIMITS } from '../constants/app.constants';
import { RECORD_TYPE_VALUES } from '../constants/domain.constants';

const mongoIdSchema = Joi.string().hex().length(VALIDATION_LIMITS.MONGO_OBJECT_ID_LENGTH);

export const createRecordSchema = {
    body: Joi.object({
        amount: Joi.number().required(),
        type: Joi.string()
            .valid(...RECORD_TYPE_VALUES)
            .required(),
        category: Joi.string()
            .trim()
            .min(VALIDATION_LIMITS.DEFAULT_MIN_LENGTH)
            .max(VALIDATION_LIMITS.DEFAULT_MAX_LENGTH)
            .required(),
        date: Joi.date().optional(),
        note: Joi.string().trim().max(VALIDATION_LIMITS.NOTE_MAX_LENGTH).optional(),
    }),
};

export const getRecordsSchema = {
    query: Joi.object({
        type: Joi.string()
            .valid(...RECORD_TYPE_VALUES)
            .optional(),
        category: Joi.string()
            .trim()
            .min(VALIDATION_LIMITS.DEFAULT_MIN_LENGTH)
            .max(VALIDATION_LIMITS.DEFAULT_MAX_LENGTH)
            .optional(),
        page: Joi.number().integer().min(VALIDATION_LIMITS.DEFAULT_MIN_LENGTH).default(VALIDATION_LIMITS.PAGE_DEFAULT),
        limit: Joi.number()
            .integer()
            .min(VALIDATION_LIMITS.DEFAULT_MIN_LENGTH)
            .max(VALIDATION_LIMITS.LIMIT_MAX)
            .default(VALIDATION_LIMITS.LIMIT_DEFAULT),
    }),
};

export const updateRecordSchema = {
    params: Joi.object({
        id: mongoIdSchema.required(),
    }),
    body: Joi.object({
        amount: Joi.number().optional(),
        type: Joi.string()
            .valid(...RECORD_TYPE_VALUES)
            .optional(),
        category: Joi.string()
            .trim()
            .min(VALIDATION_LIMITS.DEFAULT_MIN_LENGTH)
            .max(VALIDATION_LIMITS.DEFAULT_MAX_LENGTH)
            .optional(),
        date: Joi.date().optional(),
        note: Joi.string().trim().max(VALIDATION_LIMITS.NOTE_MAX_LENGTH).optional(),
    }).min(VALIDATION_LIMITS.UPDATE_BODY_MIN_FIELDS),
};

export const deleteRecordSchema = {
    params: Joi.object({
        id: mongoIdSchema.required(),
    }),
};
