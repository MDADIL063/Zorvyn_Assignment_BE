import { Request, Response } from 'express';
import { User } from '../models/user.model';
import jwt from 'jsonwebtoken';
import { ENV_KEYS, HTTP_STATUS, RESPONSE_MESSAGES, TOKEN_CONFIG } from '../constants/app.constants';
import { getRequiredEnv } from '../utils/env';
import { UserRole } from '../constants/domain.constants';

interface CreateUserRequestBody {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}

interface LoginRequestBody {
    email: string;
    password: string;
}

/**
 * Creates a user account. Input is validated by Joi middleware before reaching this controller.
 */
export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body as CreateUserRequestBody;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: RESPONSE_MESSAGES.USER_ALREADY_EXISTS,
            });
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
        });

        const userResponse = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
        };

        res.status(HTTP_STATUS.CREATED).json(userResponse);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.USER_CREATE_ERROR });
    }
};

/**
 * Authenticates a user and returns a signed JWT token.
 */
export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body as LoginRequestBody;
        const jwtSecret = getRequiredEnv(ENV_KEYS.JWT_SECRET);

        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                message: RESPONSE_MESSAGES.AUTHENTICATION_FAILED,
            });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                message: RESPONSE_MESSAGES.AUTHENTICATION_FAILED,
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            jwtSecret,
            {
                expiresIn: TOKEN_CONFIG.EXPIRES_IN,
                algorithm: TOKEN_CONFIG.JWT_ALGORITHM,
            },
        );

        res.status(HTTP_STATUS.OK).json({
            message: RESPONSE_MESSAGES.LOGIN_SUCCESS,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        if (error instanceof Error && error.message.includes(ENV_KEYS.JWT_SECRET)) {
            return res
                .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ message: RESPONSE_MESSAGES.SERVER_CONFIGURATION_ERROR });
        }

        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.LOGIN_ERROR });
    }
};
