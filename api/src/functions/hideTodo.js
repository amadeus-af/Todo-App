const { app } = require('@azure/functions');
const db = require('../db');

// POST /api/hideTodo  { id }  -> soft delete: the row stays in the database, flagged hidden.
app.http('hideTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const { id } = await request.json();
        if (!id) return { status: 400, jsonBody: { error: 'id is required' } };

        await db.query('UPDATE todos SET hidden = TRUE WHERE id = ?', [id]);
        const [rows] = await db.query('SELECT * FROM todos WHERE id = ?', [id]);
        if (!rows.length) return { status: 404, jsonBody: { error: 'Not found' } };
        return { jsonBody: rows[0] };
    }
});
