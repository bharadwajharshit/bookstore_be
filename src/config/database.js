import utils from '../utils/index.js';

export default {
  mysql: {
    host: utils.getEnv('DB_HOST'),
    port: utils.getEnv('DB_PORT'),
    user: utils.getEnv('DB_USER'),
    password: utils.getEnv('DB_PASSWORD'),
    db: utils.getEnv('DB_NAME'),
    dialectOptions: {
      useUTC: false, //for reading from database
      dateStrings: true,
      typeCast: function (field, next) { // for reading from database
        console.log("FIELD", field.type)
        if (field.type === 'DATETIME') {
          
          return field.string()
        }
          return next()
        },
    },
    timezone: '+05:30', // for writing to database
  },
};
