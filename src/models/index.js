
import fs from 'fs';
import Sequelize from 'sequelize';
import path from 'path';
import config from '../config/database.js';

export default async function initialDBSetup() {
  const dbConfig = config.mysql;
  const absolutePath = path.resolve('./', './src', './models');
  const db = {};

  const sequelize = new Sequelize(
    dbConfig.db,
    dbConfig.user,
    dbConfig.password,
    {
      host: dbConfig.host,
      port: dbConfig.port,
      timezone: dbConfig.timezone,
      logging: false,
      dialect: 'mysql',
    }
  );

  const fileName = fs
    .readdirSync(absolutePath)
    .filter((file) => file.indexOf('.') !== 0 && file !== 'index.js');

  const imports = fileName.map(async (file) => {

    try {
      const Imp = await import(`./${file}`);
      const model = Imp.default(sequelize, Sequelize.DataTypes);
      db[model.name] = model;
      return Imp;
    } catch (error) {
      console.log("error db service---", error);
    }

  });

  await Promise.all(imports);

  Object.keys(db).forEach((modelName) => {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
    if (db[modelName].seedData) {
      db[modelName].seedData(config);
    }
    if (db[modelName].loadScopes) {
      db[modelName].loadScopes(db);
    }
  });

  db.sequelize = sequelize;
  db.Sequelize = Sequelize;

  return db;
}
