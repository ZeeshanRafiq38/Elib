import { config } from "../config/config";

const globalErrorHandler = (err: any, req: any, res: any, next: any) => {
  const status = err.statusCode || 500;
  return res.status(status).json({
    message: err.message,
    errorStack: config.env === "development" ? err.stack : "",
  });
};

export default globalErrorHandler;
