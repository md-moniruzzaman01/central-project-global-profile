import catchAsync from '@libs/catchAsync';
import sendResponse from '@libs/sendResponse';
import { Request, Response } from 'express';
import { GlobalService } from './globalProfile.services';

const getAllAdmins = catchAsync(async (req: Request, res: Response) => {
  const result = await GlobalService.getAllItems();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Admins retrieved successfully !',
    // meta: result.meta,
    // data: result.data,
  });
});

export const ProfileController = {
  getAllAdmins,
};
