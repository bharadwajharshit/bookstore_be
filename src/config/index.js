import utils from '../utils/index.js';

export default {
  app: {
    name: utils.getEnv('APP_NAME'),
    baseUrl: utils.getEnv('BASE_URL'),
    adminUrl: utils.getEnv('ADMIN_URL'),
    environment: utils.getEnv('NODE_ENV'),
    cryptrSecretKey: utils.getEnv('CRYPTR_SECRET'),

  },
  jwtSecret: utils.getEnv('JWT_SECRET'),
  jwtExpireIn: utils.getEnv('JWT_EXPIRE_IN'),

};
