import Joi from 'joi';
import { VALIDATION_LIMITS } from '../constants/app.constants';
import { USER_ROLE_VALUES } from '../constants/domain.constants';

export const createUserSchema = {
    body: Joi.object({
        name: Joi.string()
            .trim()
            .min(VALIDATION_LIMITS.NAME_MIN_LENGTH)
            .max(VALIDATION_LIMITS.DEFAULT_MAX_LENGTH)
            .required(),
        email: Joi.string().trim().email().required(),
        password: Joi.string()
            .min(VALIDATION_LIMITS.PASSWORD_MIN_LENGTH)
            .max(VALIDATION_LIMITS.PASSWORD_MAX_LENGTH)
            .required(),
        role: Joi.string()
            .valid(...USER_ROLE_VALUES)
            .optional(),
    }),
};

export const loginUserSchema = {
    body: Joi.object({
        email: Joi.string().trim().email().required(),
        password: Joi.string().required(),
    }),
};
