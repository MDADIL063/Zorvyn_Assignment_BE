import { RESPONSE_MESSAGES } from '../constants/app.constants';

/**
 * Reads a required environment variable.
 * Throws an error when the key is missing or empty.
 */
export const getRequiredEnv = (key: string): string => {
    const value = process.env[key];

    if (!value || !value.trim()) {
        throw new Error(`${RESPONSE_MESSAGES.MISSING_ENV_VARIABLE_PREFIX} ${key}`);
    }

    return value;
};
