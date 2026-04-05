export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
} as const;

export const API_PATHS = {
    USERS: '/api/users',
    RECORDS: '/api/records',
    DASHBOARD: '/api/dashboard',
} as const;

export const ROUTE_PATHS = {
    ROOT: '/',
    LOGIN: '/login',
    CREATE: '/create',
    BY_ID: '/:id',
} as const;

export const VALIDATION_LIMITS = {
    MONGO_OBJECT_ID_LENGTH: 24,
    NAME_MIN_LENGTH: 2,
    DEFAULT_MIN_LENGTH: 1,
    DEFAULT_MAX_LENGTH: 100,
    NOTE_MAX_LENGTH: 500,
    PASSWORD_MIN_LENGTH: 6,
    PASSWORD_MAX_LENGTH: 128,
    PAGE_DEFAULT: 1,
    LIMIT_DEFAULT: 5,
    LIMIT_MAX: 100,
    UPDATE_BODY_MIN_FIELDS: 1,
} as const;

export const TOKEN_CONFIG = {
    EXPIRES_IN: '1d',
    BEARER_PREFIX: 'Bearer',
    JWT_ALGORITHM: 'HS256',
} as const;

export const ENV_KEYS = {
    PORT: 'PORT',
    MONGO_URI: 'MONGO_URI',
    JWT_SECRET: 'JWT_SECRET',
} as const;

export const MODEL_NAMES = {
    USER: 'User',
    RECORD: 'Record',
} as const;

export const APP_MESSAGES = {
    API_RUNNING: 'API Running',
    SERVER_RUNNING: 'Server running on port',
    MONGODB_CONNECTED: 'MongoDB Connected',
} as const;

export const APP_DEFAULTS = {
    PORT: 5000,
    PROCESS_EXIT_FAILURE_CODE: 1,
    MILLISECONDS_IN_SECOND: 1000,
    SECONDS_IN_MINUTE: 60,
} as const;

export const SECURITY_CONFIG = {
    RATE_LIMIT_WINDOW_MINUTES: 15,
    RATE_LIMIT_MAX_LOGIN_ATTEMPTS: 5,
    RATE_LIMIT_STANDARD_HEADERS: true,
    RATE_LIMIT_LEGACY_HEADERS: false,
} as const;

export const LOGGING_CONFIG = {
    FORMAT: 'combined',
    SKIP_HEALTH_CHECK: true,
} as const;

export const RESPONSE_MESSAGES = {
    VALIDATION_FAILED: 'Validation failed',
    NOT_AUTHORIZED: 'Not authorized',
    INVALID_TOKEN: 'Invalid token',
    ACCESS_DENIED: 'Access Denied',
    ROLE_MIDDLEWARE_ERROR: 'Error in role middleware',
    CREATE_USER_REQUIRED_FIELDS: 'All fields are required',
    USER_ALREADY_EXISTS: 'User already exists',
    USER_CREATE_ERROR: 'Error creating user',
    LOGIN_REQUIRED_FIELDS: 'Email and password are required',
    AUTHENTICATION_FAILED: 'Invalid email or password',
    INVALID_CREDENTIALS: 'Invalid credentials',
    LOGIN_SUCCESS: 'Login successful',
    LOGIN_ERROR: 'Login error',
    RECORD_REQUIRED_FIELDS: 'Amount, type and category are required',
    RECORD_CREATE_ERROR: 'Error creating record',
    RECORD_FETCH_ERROR: 'Error fetching records',
    RECORD_NOT_FOUND: 'Record not found',
    RECORD_UPDATE_ERROR: 'Error updating record',
    RECORD_DELETE_SUCCESS: 'Record deleted successfully',
    RECORD_DELETE_ERROR: 'Error deleting record',
    SUMMARY_FETCH_ERROR: 'Error fetching summary',
    SERVER_CONFIGURATION_ERROR: 'Server configuration error',
    MISSING_ENV_VARIABLE_PREFIX: 'Missing required environment variable:',
    LOGIN_RATE_LIMIT_EXCEEDED: 'Too many login attempts, please try again later.',
    LOGGING_MIDDLEWARE_ERROR: 'Request logging middleware configuration error',
} as const;
