import { Request, Response } from 'express';
import { Record } from '../models/record.model';
import { HTTP_STATUS, RESPONSE_MESSAGES, VALIDATION_LIMITS } from '../constants/app.constants';
import { RecordType } from '../constants/domain.constants';

interface RecordFilter {
    type?: RecordType;
    category?: string;
}

interface GetRecordsQuery {
    type?: RecordType;
    category?: string;
    page?: number;
    limit?: number;
}

export const createRecord = async (req: Request, res: Response) => {
    try {
        const record = await Record.create(req.body);

        res.status(HTTP_STATUS.CREATED).json(record);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.RECORD_CREATE_ERROR });
    }
};

export const getRecords = async (req: Request, res: Response) => {
    try {
        const {
            type,
            category,
            page = VALIDATION_LIMITS.PAGE_DEFAULT,
            limit = VALIDATION_LIMITS.LIMIT_DEFAULT,
        } = req.query as unknown as GetRecordsQuery;

        const filter: RecordFilter = {};

        if (type) filter.type = type;
        if (category) filter.category = category;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        const skip = (pageNumber - 1) * limitNumber;

        const records = await Record.find(filter).skip(skip).limit(limitNumber).sort({ createdAt: -1 });

        const total = await Record.countDocuments(filter);

        res.status(HTTP_STATUS.OK).json({
            total,
            page: pageNumber,
            pages: Math.ceil(total / limitNumber),
            records,
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.RECORD_FETCH_ERROR });
    }
};

export const updateRecord = async (req: Request, res: Response) => {
    try {
        const record = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!record) {
            return res.status(HTTP_STATUS.NOT_FOUND).json({
                message: RESPONSE_MESSAGES.RECORD_NOT_FOUND,
            });
        }

        res.status(HTTP_STATUS.OK).json(record);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.RECORD_UPDATE_ERROR });
    }
};

export const deleteRecord = async (req: Request, res: Response) => {
    try {
        const record = await Record.findByIdAndDelete(req.params.id);

        if (!record) {
            return res.status(HTTP_STATUS.NOT_FOUND).json({
                message: RESPONSE_MESSAGES.RECORD_NOT_FOUND,
            });
        }

        res.status(HTTP_STATUS.OK).json({
            message: RESPONSE_MESSAGES.RECORD_DELETE_SUCCESS,
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.RECORD_DELETE_ERROR });
    }
};
