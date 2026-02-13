import { NextFunction, Request, Response } from "express";

const asyncHandler =
  (
    constrollerFn: (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => Promise<void>,
  ) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(constrollerFn(req, res, next)).catch(next);
  };

export default asyncHandler;
