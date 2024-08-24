import winston from 'winston';
import 'winston-daily-rotate-file';

const transport = new winston.transports.DailyRotateFile({
  filename: 'application-%DATE%.log',
  dirname: 'src/logs',
  datePattern: 'YYYY-MM-DD-HH',
  zippedArchive: true,
  maxSize: '5m',
  maxFiles: '1d',
});

const messageFormat = (info) => {
  return `{"level": ${info.level}: message: ${info.message} Date: ${[
    info.timestamp,
  ]}:}`;
};

const logger = winston.createLogger({
  transports: [transport],
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'MMM-DD-YYYY HH:mm:ss',
    }),
    winston.format.printf(messageFormat)
  ),
});

export default logger;
