import express from 'express';
import { routeNotFound } from './middlewares/routeNoteFound.js';
import { apiRouter } from './routes/index.js';

export const createApp = () => {
    const app = express();

    app.use(express.json());
    app.use('/api', apiRouter)


    app.use(routeNotFound);
    return app;
}