export const USER_ROLES = {
    ADMIN: 'admin',
    ANALYST: 'analyst',
    VIEWER: 'viewer',
} as const;

export const USER_ROLE_VALUES = Object.values(USER_ROLES);

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const USER_STATUSES = {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
} as const;

export const USER_STATUS_VALUES = Object.values(USER_STATUSES);

export type UserStatus = (typeof USER_STATUSES)[keyof typeof USER_STATUSES];

export const RECORD_TYPES = {
    INCOME: 'income',
    EXPENSE: 'expense',
} as const;

export const RECORD_TYPE_VALUES = Object.values(RECORD_TYPES);

export type RecordType = (typeof RECORD_TYPES)[keyof typeof RECORD_TYPES];
