const { app } = require('@azure/functions');
const db = require('../db');

// POST /api/updateTodo  { id, done }
app.http('updateTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const { id, done } = await request.json();
        if (!id || typeof done !== 'boolean') {
            return { status: 400, jsonBody: { error: 'id and boolean done are required' } };
        }

        await db.query('UPDATE todos SET done = ?, completedAt = ? WHERE id = ?', [done, done ? new Date() : null, id]);
        const [rows] = await db.query('SELECT * FROM todos WHERE id = ?', [id]);
        if (!rows.length) return { status: 404, jsonBody: { error: 'Not found' } };
        return { jsonBody: rows[0] };
    }
});
