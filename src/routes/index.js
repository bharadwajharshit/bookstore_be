import { Router } from 'express';
import loggers from '../services/logger.service.js';
import account from "./account.js";
import bookRoute from "./book.js";
import utility from '../utils/index.js';

const router = Router();
const register = (app) => {
  app.use(router);

  router.use('/api', [
    account,
    bookRoute
  ]);

  app.use((error, req, res, next) => {
    const internalError = 'INTERNAL_SERVER_ERROR';
    if (!error.status || error.status === internalError) {
      loggers.error(`internal error ${new Date()} ${error}`);
    }
    res.status(error.status || internalError).json({
      success: false,
      data: [],
      error,
      message: "INTERNAL_ERROR"
    });
  });

  app.use((req, res) => {
    const error = new Error('Not Found');
    res.status(400).json({
      success: false,
      data: [],
      error,
      message: error.message,
    });
  });
};
export default register;
