import { NextFunction, Request, Response } from 'express';
import { ObjectSchema } from 'joi';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../constants/app.constants';

interface ValidationSchemas {
    body?: ObjectSchema;
    query?: ObjectSchema;
    params?: ObjectSchema;
}

type RequestSegment = 'body' | 'query' | 'params';

const joiOptions = {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true,
};

export const validateRequest = (schemas: ValidationSchemas) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const errors: string[] = [];

        const validateSegment = (schema: ObjectSchema | undefined, segment: RequestSegment) => {
            if (!schema) return;

            const { error, value } = schema.validate(req[segment], joiOptions);

            if (error) {
                errors.push(...error.details.map((detail) => detail.message));
                return;
            }

            if (segment === 'body') {
                req.body = value;
            } else if (segment === 'params') {
                req.params = value;
            } else if (segment === 'query') {
                (req as any).validatedQuery = value;
            }
        };

        validateSegment(schemas.body, 'body');
        validateSegment(schemas.query, 'query');
        validateSegment(schemas.params, 'params');

        if (errors.length > 0) {
            return res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: RESPONSE_MESSAGES.VALIDATION_FAILED,
                errors,
            });
        }

        next();
    };
};
