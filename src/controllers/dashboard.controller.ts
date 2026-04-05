import { Request, Response } from 'express';
import { Record } from '../models/record.model';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../constants/app.constants';
import { RECORD_TYPES } from '../constants/domain.constants';

/**
 * Returns aggregated dashboard metrics for records.
 */
export const getSummary = async (req: Request, res: Response) => {
    try {
        const income = await Record.aggregate([
            { $match: { type: RECORD_TYPES.INCOME } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
        ]);

        const expense = await Record.aggregate([
            { $match: { type: RECORD_TYPES.EXPENSE } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
        ]);

        const categoryWise = await Record.aggregate([
            {
                $group: {
                    _id: '$category',
                    total: { $sum: '$amount' },
                },
            },
        ]);

        const totalIncome = income[0]?.total || 0;
        const totalExpense = expense[0]?.total || 0;

        res.status(HTTP_STATUS.OK).json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            categoryWise,
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: RESPONSE_MESSAGES.SUMMARY_FETCH_ERROR });
    }
};
