require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Welcome to CleanData Pro API',
        endpoints: {
            health: '/health',
            phone: '/v1/phone/format',
            email: '/v1/email/verify',
            name: '/v1/name/polish',
            batch: '/v1/batch'
        }
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'CleanData Pro is online' });
});

const dataController = require('./controllers/data.controller');

// V1 Endpoints
const v1Router = express.Router();
v1Router.post('/phone/format', dataController.formatPhone);
v1Router.post('/email/verify', dataController.verifyEmail);
v1Router.post('/name/polish', dataController.polishName);
v1Router.post('/batch', dataController.batchProcess);

app.use('/v1', v1Router);

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
});

app.listen(PORT, () => {
    console.log(`CleanData Pro is running on port ${PORT}`);
});
