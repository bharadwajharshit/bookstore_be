import app from './app.js';
import services from './services/index.js';

const port = app.get('port') ?? 3030;
const { logger, database } = services;
console.log(port);
app.listen(port, () => {
  logger.info(`Server is running at ${port} port`);
  console.log(`Server is running at ${port} port`);
  database();
});


