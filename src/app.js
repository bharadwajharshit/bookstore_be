import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import utils from './utils/index.js';
import router from './routes/index.js';


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(
  morgan('combined', {
  })
);

app.use(cors());
app.use(helmet());
app.set('port', utils.getEnv('APP_PORT'));

router(app);

app.all('*', (req, res) => {
  res.json('Node App Setup');
});


export default app;
