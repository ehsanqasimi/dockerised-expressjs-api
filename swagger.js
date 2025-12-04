const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Task API Documentation',
            version: '1.0.0',
            description: 'A simple Express API with MongoDB for managing tasks',
            contact: {
                name: 'API Support',
                email: 'support@taskapi.com'
            },
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server',
            },
            {
                url: 'https://your-domain.com',
                description: 'Production server',
            },
        ],
        tags: [
            {
                name: 'Tasks',
                description: 'Task management endpoints'
            },
            {
                name: 'Health',
                description: 'Health check endpoints'
            }
        ]
    },
    apis: ['./server.js'], // Path to the API files
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;