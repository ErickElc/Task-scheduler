import express, { Application } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import routes from './routes';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middlewares/errorHandler';

const app: Application = express();

// CORS configuration (prepared for frontend integration)
const corsOptions = {
    origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173'],
    credentials: true,
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes FIRST (before swagger to avoid conflicts)
app.use('/api', routes);

// Swagger documentation at /api-docs
const swaggerSetup = swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Task Scheduler API Docs',
});
app.use('/api-docs', swaggerUi.serve, swaggerSetup);

// Serve Swagger JSON
app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

// Redirect root to api-docs
app.get('/', (_req, res) => {
    res.redirect('/api-docs');
});

// Error handling middleware
app.use(errorHandler);

export default app;
