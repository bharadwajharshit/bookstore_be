import Models from '../models/index.js';
import logger from './logger.service.js';

async function establishDbConnection() {
  const db = await Models();
  db.sequelize
    .authenticate()
    .then(async () => {
      logger.info('Database connected successfully');
      await db.sequelize
        .sync()
        .then(() => {
          logger.info('Database sync successfully');
        })
        .catch((error) => {
          console.log("first error---", error);
          logger.info('Database syncing error %s', error);
        });
    })
    .catch((error) => {
      console.log("second error----", error);
      logger.info('Database connection error %s', error);
    });
}

export default establishDbConnection;
