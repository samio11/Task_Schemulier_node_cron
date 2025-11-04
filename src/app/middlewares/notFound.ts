import { NextFunction, Request, Response } from "express";

export const notFoundRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  return res.status(404).json({
    success: false,
    message: "Api not found...",
    error: "",
  });
};
