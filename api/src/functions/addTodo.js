const { app } = require('@azure/functions');
const db = require('../db');

app.http('addTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const body = await request.json();
        const [result] = await db.query('INSERT INTO todos (title) VALUES (?)', [body.title]);
        const [rows] = await db.query('SELECT * FROM todos WHERE id = ?', [result.insertId]);
        return { status: 201, jsonBody: rows[0] };
    }
});
