import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: Error,
  request: Request,
  response: Response,
  next: NextFunction
) {
  console.error(err);

  return response.status(400).json({
    message: err.message || "Erro interno do servidor"
  });
}