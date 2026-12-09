const { app } = require('@azure/functions');
const db = require('../db');

app.http('getTodos', {
    methods: ['GET'],
    authLevel: 'anonymous',
    handler: async () => {
        const [rows] = await db.query('SELECT * FROM todos ORDER BY createdAt DESC, id DESC');
        return { jsonBody: rows };
    }
});
