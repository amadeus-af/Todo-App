const { app } = require('@azure/functions');
const db = require('../db');

// POST /api/hideAllCompleted -> soft delete: flags every completed row hidden, nothing is removed.
app.http('hideAllCompleted', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async () => {
        const [result] = await db.query('UPDATE todos SET hidden = TRUE WHERE done = TRUE AND hidden = FALSE');
        return { jsonBody: { hidden: result.affectedRows } };
    }
});
